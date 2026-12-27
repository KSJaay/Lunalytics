// import type definitions
import type { Request, Response } from 'express';
import Role from '../../../shared/permissions/role.js';
import { MemberPermissionBits } from '../../../shared/permissions/bitFlags.js';
import {
  fetchWorkspace,
  fetchWorkspaceMembers,
} from '../../database/queries/workspace.js';
import { handleError } from '../../utils/errors.js';

const workspaceMembersMiddleware = async (
  _request: Request,
  response: Response
) => {
  try {
    const { workspaceId, member } = response.locals;

    const role = new Role('member', member.permission);

    const memberHasManageTeamPermission = role.hasPermission(
      MemberPermissionBits.MANAGE_TEAM
    );

    const members = await fetchWorkspaceMembers(
      memberHasManageTeamPermission,
      workspaceId
    );

    const workspace = await fetchWorkspace(workspaceId);

    const formattedMembers = members?.map((user) => {
      return {
        ...user,
        isOwner: user.email === workspace.ownerId,
      };
    });

    return response.send(formattedMembers || []);
  } catch (error) {
    handleError(error, response);
  }
};

export default workspaceMembersMiddleware;
