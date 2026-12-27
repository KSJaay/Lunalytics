import { Router } from 'express';
import { createRoute } from '../../utils/createRoute.js';
import { fetchMember, removeMember } from '../../database/queries/member.js';
import authorizeWorkspace from '../../middleware/authorizeWorkspace.js';
import Role from '../../../shared/permissions/role.js';
import { MemberPermissionBits } from '../../../shared/permissions/bitFlags.js';
import { handleError } from '../../utils/errors.js';
import WORKSPACE_MEMBER_ERRORS from '../../../shared/constants/errors/workspaceMember.js';

const initialiseRoute = (router: Router) => {
  createRoute(router, {
    method: 'post',
    path: '/api/workspace/member/remove',
    summary: 'Remove a member from the current workspace',
    description: 'Remove a member from the current workspace',
    tags: ['workspace'],
    security: '512',
    deprecated: false,
    validations: {},
    responses: [],
    middlewares: [
      authorizeWorkspace,
      async (request, response) => {
        try {
          const { workspace, workspaceId, member } = response.locals;
          const { email }: { email?: string } = request.body;

          if (!email) {
            return response.status(401).json({
              message: 'Invalid email address provided',
            });
          }

          const targetMember = await fetchMember(email, workspaceId);

          if (!targetMember) {
            return response.status(404).json(WORKSPACE_MEMBER_ERRORS.WM001);
          }

          const targetMemberRole = new Role(targetMember.permission);
          const actionMemberRole = new Role(member.permission);

          if (targetMember.email === workspace.ownerId) {
            return response.status(403).json(WORKSPACE_MEMBER_ERRORS.WM003);
          }

          if (
            targetMemberRole.hasPermission(
              MemberPermissionBits.ADMINISTRATOR
            ) &&
            member.email !== workspace.ownerId
          ) {
            // Cannot remove an admin unless you're the owner
            return response.status(403).json(WORKSPACE_MEMBER_ERRORS.WM003);
          }

          if (
            targetMemberRole.hasPermission(MemberPermissionBits.MANAGE_TEAM) &&
            actionMemberRole.hasPermission(MemberPermissionBits.MANAGE_TEAM) &&
            !actionMemberRole.hasPermission(MemberPermissionBits.ADMINISTRATOR)
          ) {
            // Cannot remove member as member has the same permissions as you
            return response.status(403).json(WORKSPACE_MEMBER_ERRORS.WM003);
          }

          await removeMember(targetMember.email, workspaceId);

          return response.send(200);
        } catch (err) {
          handleError(err, response);
        }
      },
    ],
  });
};

export default initialiseRoute;
