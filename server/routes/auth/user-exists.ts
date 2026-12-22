// import * as zod from 'zod';
import { Router } from 'express';
import { createRoute } from '../../utils/createRoute.js';
import emailExistsMiddleware from '../../middleware/auth/emailExists.js';

const initialiseRoute = (router: Router) => {
  createRoute(router, {
    method: 'post',
    path: '/api/auth/user/exists',
    summary: 'User exists',
    description:
      'Checks if a user exists based on the provided email. Useful for registration, invitations, and validation.',
    tags: ['auth'],
    security: 'false',
    deprecated: false,
    validations: {},
    responses: [],
    middlewares: [emailExistsMiddleware],
  });
};

export default initialiseRoute;
