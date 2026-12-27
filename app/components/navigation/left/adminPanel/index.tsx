// import node_modules
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';
import { FaUsers } from 'react-icons/fa';
import { BsRocketTakeoffFill, BsShieldLockFill } from 'react-icons/bs';

// import local files
import Menu from '../../../ui/menu';
import ManageWorkspaces from './workspaces';
import useUserContext from '../../../../context/user';
import SettingsAuthentication from '../../../settings/authentication';
import { UserPermissionBits } from '../../../../../shared/permissions/bitFlags';
import ManageUsers from '../../../../components/settings/manage';
import useMemberContext from '../../../../context/member';

const LeftNavigationAdminPanel = observer(() => {
  const { hasPermission } = useUserContext();
  const { member } = useMemberContext();
  const { t } = useTranslation();

  const adminTabs = [
    {
      title: t('navigation.workspaces'),
      items: [
        {
          id: 'manage-workspaces',
          title: t('navigation.manageWorkspaces'),
          permission: UserPermissionBits.MANAGE_WORKSPACES,
          component: ManageWorkspaces,
          icon: <BsRocketTakeoffFill />,
        },
        {
          id: 'authentication',
          title: t('navigation.authentication'),
          permission: UserPermissionBits.ADMINISTRATOR,
          component: SettingsAuthentication,
          icon: <BsShieldLockFill />,
        },
        // {
        //   id: 'invites',
        //   title: 't('navigation.settings.invites')',
        //   permission: UserPermissionBits.MANAGE_INVITES,
        //   component: ManageInvites,
        // },
        {
          id: 'manage-team',
          title: t('navigation.manageUsers'),
          permission: UserPermissionBits.MANAGE_TEAM,
          component: ManageUsers,
          icon: <FaUsers />,
          needsMemberPermissions: true,
        },
      ],
    },
  ];

  const filteredTabs = adminTabs
    .map((tab) => {
      const filteredItems = tab.items.filter((item) => {
        if (!item.permission) {
          return true;
        }

        if (item.needsMemberPermissions) {
          return member?.role.hasPermission(item.permission);
        }

        return hasPermission(item.permission);
      });

      return { ...tab, items: filteredItems };
    })
    .filter((tab) => tab.items.length > 0);

  return <Menu items={filteredTabs} />;
});

export default LeftNavigationAdminPanel;
