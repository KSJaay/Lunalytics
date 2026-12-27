import {
  MemberPermissionBits,
  UserPermissionBits,
} from '../../shared/permissions/bitFlags.js';
import type { ConstantPermissionsProp } from '../../shared/types/constant';

export const memberPermissionsWithDescription: ConstantPermissionsProp[] = [
  {
    permission: MemberPermissionBits.VIEW_MONITORS,
    title: 'permissions.member.viewMonitors.title',
    description: 'permissions.member.viewMonitors.description',
  },
  {
    permission: MemberPermissionBits.MANAGE_MONITORS,
    title: 'permissions.member.manageMonitors.title',
    description: 'permissions.member.manageMonitors.description',
  },
  {
    permission: MemberPermissionBits.VIEW_NOTIFICATIONS,
    title: 'permissions.member.viewNotifications.title',
    description: 'permissions.member.viewNotifications.description',
  },
  {
    permission: MemberPermissionBits.MANAGE_NOTIFICATIONS,
    title: 'permissions.member.manageNotifications.title',
    description: 'permissions.member.manageNotifications.description',
  },
  {
    permission: MemberPermissionBits.VIEW_STATUS_PAGES,
    title: 'permissions.member.viewStatusPages.title',
    description: 'permissions.member.viewStatusPages.description',
  },
  {
    permission: MemberPermissionBits.MANAGE_STATUS_PAGES,
    title: 'permissions.member.manageStatusPages.title',
    description: 'permissions.member.manageStatusPages.description',
  },
  {
    permission: MemberPermissionBits.VIEW_INCIDENTS,
    title: 'permissions.member.viewIncidents.title',
    description: 'permissions.member.viewIncidents.description',
  },
  {
    permission: MemberPermissionBits.MANAGE_INCIDENTS,
    title: 'permissions.member.manageIncidents.title',
    description: 'permissions.member.manageIncidents.description',
  },
  {
    permission: MemberPermissionBits.MANAGE_TEAM,
    title: 'permissions.member.manageTeam.title',
    description: 'permissions.member.manageTeam.description',
  },
  {
    permission: MemberPermissionBits.ADMINISTRATOR,
    title: 'permissions.member.administrator.title',
    description: 'permissions.member.administrator.description',
  },
];

export const userPermissionsWithDescription: ConstantPermissionsProp[] = [
  {
    permission: UserPermissionBits.MANAGE_WORKSPACES,
    title: 'permissions.user.manageWorkspace.title',
    description: 'permissions.user.manageWorkspace.description',
  },
  {
    permission: UserPermissionBits.MANAGE_TEAM,
    title: 'permissions.user.manageTeam.title',
    description: 'permissions.user.manageTeam.description',
  },
  {
    permission: UserPermissionBits.MANAGE_INVITES,
    title: 'permissions.user.manageInvites.title',
    description: 'permissions.user.manageInvites.description',
  },
  {
    permission: UserPermissionBits.ADMINISTRATOR,
    title: 'permissions.user.administrator.title',
    description: 'permissions.user.administrator.description',
  },
];
