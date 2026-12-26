import './tab.scss';

import { settingsTabLabels, type SettingsTabNames } from './desktop';

// import dependencies
import {
  FaChevronRight,
  FaUserCircle,
  IoColorPalette,
  IoMdHelpCircle,
  FaUsers,
} from '../../../icons';
import { IoKey } from 'react-icons/io5';
import { useTranslation } from 'react-i18next';

const tabs = (isAdmin: boolean) => [
  {
    title: 'settings.tabs.generalSettings',
    items: [
      {
        name: 'Account',
        icon: <FaUserCircle />,
      },
      {
        name: 'Appearance',
        icon: <IoColorPalette />,
      },
    ],
  },
  {
    title: 'settings.tabs.workspaceSettings',
    items: isAdmin
      ? [
          {
            name: 'API Token',
            icon: <IoKey />,
          },
          {
            name: 'Manage Team',
            icon: <FaUsers />,
          },
          {
            name: 'About',
            icon: <IoMdHelpCircle />,
          },
        ]
      : [
          {
            name: 'Manage Team',
            icon: <FaUsers />,
          },
          {
            name: 'About',
            icon: <IoMdHelpCircle />,
          },
        ],
  },
];

const SettingsMobileTabs = ({
  handleTabChange,
  isAdmin = false,
}: {
  handleTabChange: (page: SettingsTabNames) => void;
  isAdmin?: boolean;
}) => {
  const { t } = useTranslation();

  const tabsList = tabs(isAdmin).map(({ title, items }) => {
    const itemsList = items.map((item) => {
      return (
        <div
          key={item.name}
          id={`${item.name.toLowerCase().replace(/\s+/g, '-')}-tab`}
          className="settings-mobile-tab-text"
          onClick={() => handleTabChange(item.name as SettingsTabNames)}
        >
          {item.icon}
          <div className="settings-mobile-tab-label">
            {t(settingsTabLabels[item.name as SettingsTabNames])}
          </div>
          <FaChevronRight className="settings-mobile-tab-arrow" />
        </div>
      );
    });

    return (
      <div key={title}>
        {title && <div className="settings-mobile-tab-title">{t(title)}</div>}
        <div className="settings-mobile-tab-items">{itemsList}</div>
      </div>
    );
  });

  return <div className="settings-mobile-tabs mobile-shown">{tabsList}</div>;
};

SettingsMobileTabs.displayName = 'SettingsMobileTabs';

export default SettingsMobileTabs;
