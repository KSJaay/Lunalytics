import { MemberPermissionBits } from '../../shared/permissions/bitFlags.js';
import type { ConstantPermissionsProp } from '../../shared/types/constant';

export const permissionsWithDescription: ConstantPermissionsProp[] = [
  {
    permission: MemberPermissionBits.VIEW_MONITORS,
    title: 'permissions.viewMonitors.title',
    description: 'permissions.viewMonitors.description',
  },
  {
    permission: MemberPermissionBits.MANAGE_MONITORS,
    title: 'permissions.manageMonitors.title',
    description: 'permissions.manageMonitors.description',
  },
  {
    permission: MemberPermissionBits.VIEW_NOTIFICATIONS,
    title: 'permissions.viewNotifications.title',
    description: 'permissions.viewNotifications.description',
  },
  {
    permission: MemberPermissionBits.MANAGE_NOTIFICATIONS,
    title: 'permissions.manageNotifications.title',
    description: 'permissions.manageNotifications.description',
  },
  {
    permission: MemberPermissionBits.VIEW_STATUS_PAGES,
    title: 'permissions.viewStatusPages.title',
    description: 'permissions.viewStatusPages.description',
  },
  {
    permission: MemberPermissionBits.MANAGE_STATUS_PAGES,
    title: 'permissions.manageStatusPages.title',
    description: 'permissions.manageStatusPages.description',
  },
  {
    permission: MemberPermissionBits.VIEW_INCIDENTS,
    title: 'permissions.viewIncidents.title',
    description: 'permissions.viewIncidents.description',
  },
  {
    permission: MemberPermissionBits.MANAGE_INCIDENTS,
    title: 'permissions.manageIncidents.title',
    description: 'permissions.manageIncidents.description',
  },
  {
    permission: MemberPermissionBits.MANAGE_TEAM,
    title: 'permissions.manageTeam.title',
    description: 'permissions.manageTeam.description',
  },
  {
    permission: MemberPermissionBits.ADMINISTRATOR,
    title: 'permissions.administrator.title',
    description: 'permissions.administrator.description',
  },
];
