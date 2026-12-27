// import node_modules
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';
import { IoMdHelpCircle } from 'react-icons/io';
import { IoLogOut } from 'react-icons/io5';
import { IoColorPalette, IoKey } from 'react-icons/io5';
import { FaPaperPlane, FaUserCircle, FaUsers } from 'react-icons/fa';

// import local files
import Menu from '../../ui/menu';
import ManageTeam from '../../settings/workspace/members';
import SettingAbout from '../../settings/about';
import ManageApiTokens from '../../settings/api';
import ManageInvites from '../../settings/invite';
import SettingsAccount from '../../settings/account';
import useMemberContext from '../../../context/member';
import SettingsLogout from '../../navigation/left/settings/logout';
import SettingsPersonalisation from '../../settings/personalisation';
import { MemberPermissionBits } from '../../../../shared/permissions/bitFlags';

const LeftNavigationSettings = observer(() => {
  const { member } = useMemberContext();
  const { t } = useTranslation();

  const settingTabs = [
    {
      title: t('navigation.settings.general'),
      items: [
        {
          id: 'my-account',
          title: t('navigation.settings.myAccount'),
          permission: null,
          component: SettingsAccount,
          icon: <FaUserCircle />,
        },
        {
          id: 'appearance',
          title: t('navigation.settings.appearance'),
          permission: null,
          component: SettingsPersonalisation,
          icon: <IoColorPalette />,
        },
      ],
    },
    {
      title: t('navigation.workspaces'),
      items: [
        {
          id: 'api-token',
          title: t('navigation.settings.apiToken'),
          permission: MemberPermissionBits.ADMINISTRATOR,
          component: ManageApiTokens,
          icon: <IoKey />,
        },
        {
          id: 'invites',
          title: t('navigation.settings.invites'),
          permission: MemberPermissionBits.ADMINISTRATOR,
          component: ManageInvites,
          icon: <FaPaperPlane />,
        },
        {
          id: 'manage-team',
          title: t('navigation.manageTeam'),
          permission: MemberPermissionBits.ADMINISTRATOR,
          component: ManageTeam,
          icon: <FaUsers />,
        },
      ],
    },
    {
      title: 'Lunalytics',
      items: [
        {
          id: 'about',
          title: t('navigation.settings.about'),
          permission: null,
          component: SettingAbout,
          icon: <IoMdHelpCircle />,
        },
        {
          id: 'sign-out',
          title: t('navigation.settings.logOut'),
          permission: null,
          component: SettingsLogout,
          icon: <IoLogOut />,
          isModal: true,
        },
      ],
    },
  ];

  const filteredTabs = settingTabs
    .map((tab) => {
      const filteredItems = tab.items.filter((item) => {
        if (!item.permission) {
          return true;
        }

        return member?.role.hasPermission(item.permission);
      });

      return { ...tab, items: filteredItems };
    })
    .filter((tab) => tab.items.length > 0);

  return <Menu items={filteredTabs} />;
});

export default LeftNavigationSettings;
