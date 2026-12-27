import { PermissionsBits } from '../../../../shared/permissions/bitFlags.js';
import Role from '../../../../shared/permissions/role.js';
import {
  declineAccess,
  getUserByEmail,
} from '../../../database/queries/user.js';
import { handleError } from '../../../utils/errors.js';

const accessRemoveMiddleware = async (request, response) => {
  try {
    const { user } = response.locals;
    const { email } = request.body;

    if (!email) {
      return response.sendStatus(400);
    }

    const targetUser = await getUserByEmail(email);

    if (!targetUser) {
      return response.status(404).send('Unable to find given user');
    }

    if (targetUser.isOwner) {
      return response.status(403).send('Unable to remove owner');
    }

    const role = new Role('targetUser', targetUser.permission);
    const actionUserRole = new Role('actionUser', user.permission);

    if (role.hasPermission(PermissionsBits.ADMINISTRATOR) && !user.isOwner) {
      return response
        .status(403)
        .send('Unable to change this users permission');
    }

    if (
      role.hasPermission(PermissionsBits.MANAGE_TEAM) &&
      !actionUserRole.hasPermission(PermissionsBits.ADMINISTRATOR)
    ) {
      return response
        .status(403)
        .send('Unable to remove user as they have the same permissions as you');
    }

    await declineAccess(email);

    return response.sendStatus(200);
  } catch (error) {
    handleError(error, response);
  }
};

export default accessRemoveMiddleware;
