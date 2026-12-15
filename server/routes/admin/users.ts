import { Router } from 'express';
import { createRoute } from '../../utils/createRoute.js';
import { fetchApplicationUsers } from '../../database/queries/admin.js';
import { userHasPermission } from '../../middleware/hasPermission.js';
import { UserPermissionBits } from '../../../shared/permissions/bitFlags.js';

const initialiseRoute = (router: Router) => {
  createRoute(router, {
    method: 'get',
    path: '/api/admin/users',
    summary: 'Get a list of all the users registered',
    description: 'Get a list of all the users registered',
    tags: ['admin'],
    security: '1',
    deprecated: false,
    validations: {},
    responses: [],
    middlewares: [
      userHasPermission(UserPermissionBits.MANAGE_TEAM),
      async (_request, response) => {
        const users = await fetchApplicationUsers();

        return response.status(200).json({ users });
      },
    ],
  });
};

export default initialiseRoute;
