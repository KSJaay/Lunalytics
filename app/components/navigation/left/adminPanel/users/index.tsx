import { useState } from 'react';
import { observer } from 'mobx-react-lite';
import dayjs from 'dayjs';
import { toast } from 'react-toastify';

import type { ContextTeamProps } from '../../../../../../shared/types/context/team';
import { UserPermissionBits } from '../../../../../../shared/permissions/bitFlags';
import useUserContext from '../../../../../context/user';
import useFetch from '../../../../../hooks/useFetch';
import ManageUsersList from './manage/user/actions';
import Loading from '../../../../ui/loading';

const userPermissions = [
  {
    permission: UserPermissionBits.ADMINISTRATOR,
    title: 'Administrator',
    description: 'Full access to application administration.',
  },
  {
    permission: UserPermissionBits.MANAGE_TEAM,
    title: 'Manage Users',
    description: 'Approve, decline, and remove application users.',
  },
  {
    permission: UserPermissionBits.MANAGE_WORKSPACES,
    title: 'Manage Workspaces',
    description: 'Manage application workspaces.',
  },
  {
    permission: UserPermissionBits.MANAGE_INVITES,
    title: 'Manage Invites',
    description: 'Manage application invites.',
  },
];

const ManageUsers = observer(() => {
  const [users, setUsers] = useState<ContextTeamProps[] | null>(null);
  const { user: currentUser, hasPermission } = useUserContext();

  const { isLoading, isError } = useFetch({
    url: '/api/admin/users',
    onSuccess: (data: { users: ContextTeamProps[] }) => setUsers(data.users),
    onFailure: () => toast.error("Couldn't fetch users"),
  });

  if (isError) return <div>Could not load users.</div>;
  if (isLoading || !users) return <Loading maxWidth={false} />;

  const sortedUsers = [...users].sort(
    (a, b) =>
      Number(b.isVerified) - Number(a.isVerified) || a.permission - b.permission
  );

  return (
    <div className="members-table">
      <div className="members-table-header">
        <div className="members-table-header-item">Name</div>
        <div className="members-table-header-item joined">Joined</div>
        <div className="members-table-header-item">Permission</div>
        <div className="members-table-header-item" />
      </div>
      {sortedUsers.map((user) => {
        const canManage =
          !user.isOwner &&
          currentUser.email !== user.email &&
          !!hasPermission(UserPermissionBits.MANAGE_TEAM);
        const avatarUrl = /^https?:\/\//i.test(user.avatar)
          ? user.avatar
          : !user.avatar
            ? '/logo.svg'
            : `/icons/${user.avatar}.png`;

        return (
          <div className="member-table-row" key={user.email}>
            <div className="member-row-name-container">
              {user.avatar ? (
                <img src={avatarUrl} className="member-row-image" alt="" />
              ) : (
                <div className="member-row-image-default">
                  {user.email.charAt(0).toUpperCase()}
                </div>
              )}
              <div className="member-row-details">
                <div className="member-row-display-name">
                  {user.displayName}
                </div>
                <div className="member-row-email">{user.email}</div>
              </div>
            </div>
            <div className="member-row-timestamp">
              <div className="member-row-timestamp-date">
                {dayjs(user.created_at).format('MMM DD, YYYY')}
              </div>
              <div className="member-row-timestamp-time">
                {dayjs(user.created_at).format('hh:mm A')}
              </div>
            </div>
            <div className="member-row-permission">
              {user.isOwner
                ? 'Owner'
                : user.permission & UserPermissionBits.ADMINISTRATOR
                  ? 'Administrator'
                  : 'User'}
            </div>
            <div className="member-row-body-icons">
              <ManageUsersList
                member={user}
                canManage={canManage}
                canEditPermissions={
                  canManage && !!hasPermission(UserPermissionBits.ADMINISTRATOR)
                }
                permissions={userPermissions}
                canAssignAdministrator={!!currentUser.isOwner}
                applicationUser
                onChange={(change, permission) => {
                  setUsers(
                    (previous) =>
                      previous?.flatMap((item) => {
                        if (item.email !== user.email) return [item];
                        if (change === 'removed') return [];
                        if (change === 'approved')
                          return [{ ...item, isVerified: true }];
                        return permission === undefined
                          ? [item]
                          : [{ ...item, permission }];
                      }) ?? null
                  );
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
});

export default ManageUsers;
