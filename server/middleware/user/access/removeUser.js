import { PermissionsBits } from '../../../../shared/permissions/bitFlags.js';
import Role from '../../../../shared/permissions/role.js';
import {
  declineAccess,
  getUserByEmail,
} from '../../../database/queries/user.js';
import { handleError } from '../../../utils/errors.js';

const accessRemoveMiddleware = async (request, response) => {
  try {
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

    if (
      role.hasPermission(PermissionsBits.ADMINISTRATOR) &&
      !targetUser.isOwner
    ) {
      return response
        .status(403)
        .send('Unable to change this users permission');
    }

    await declineAccess(email);

    return response.sendStatus(200);
  } catch (error) {
    handleError(error, response);
  }
};

export default accessRemoveMiddleware;
