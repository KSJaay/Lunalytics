import Role from '../../../../shared/permissions/role.js';
import { handleError } from '../../../utils/errors.js';
import {
  getUserByEmail,
  updateUserPermission,
} from '../../../database/queries/user.js';
import { PermissionsBits } from '../../../../shared/permissions/bitFlags.js';
import { isValidBitFlags } from '../../../../shared/permissions/isValidBitFlags.js';

const permissionUpdateMiddleware = async (request, response) => {
  try {
    const { user } = response.locals;
    const { email, permission } = request.body;

    if (!email) {
      return response.status(400).send({ message: 'Email is required' });
    }

    if (isNaN(permission) || !isValidBitFlags(permission)) {
      return response
        .status(400)
        .send({ message: 'Invalid permission format' });
    }

    const targetUserRole = new Role('user', permission);
    const actionUserRole = new Role('actionUser', user.permission);

    if (
      targetUserRole.hasPermission(PermissionsBits.ADMINISTRATOR) &&
      !user.isOwner
    ) {
      return response
        .status(400)
        .send({ message: 'Only owner can give administrator permission' });
    }

    const targetUser = await getUserByEmail(email);

    if (!targetUser) {
      return response.status(404).send('Unable to find given user');
    }

    if (targetUser.isOwner) {
      return response
        .status(403)
        .send('Unable to change this users permission');
    }

    const hasManagementRole =
      actionUserRole.hasPermission(PermissionsBits.ADMINISTRATOR) ||
      user.isOwner;

    if (
      targetUserRole.hasPermission(PermissionsBits.MANAGE_TEAM) &&
      !hasManagementRole
    ) {
      return response
        .status(403)
        .send('Unable to update user as they have the same permissions as you');
    }

    await updateUserPermission(email, permission);

    return response.sendStatus(200);
  } catch (error) {
    handleError(error, response);
  }
};

export default permissionUpdateMiddleware;
