import './tab.scss';

import type { SettingsTabNames } from './desktop';

// import dependencies
import {
  FaChevronRight,
  FaUserCircle,
  IoColorPalette,
  IoMdHelpCircle,
  FaUsers,
} from '../../../icons';
import { IoKey } from 'react-icons/io5';

const tabs = (isAdmin: boolean) => [
  {
    title: 'General Settings',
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
    title: 'Workspace Settings',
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
          <div className="settings-mobile-tab-label">{item.name}</div>
          <FaChevronRight className="settings-mobile-tab-arrow" />
        </div>
      );
    });

    return (
      <div key={title}>
        {title && <div className="settings-mobile-tab-title">{title}</div>}
        <div className="settings-mobile-tab-items">{itemsList}</div>
      </div>
    );
  });

  return <div className="settings-mobile-tabs mobile-shown">{tabsList}</div>;
};

SettingsMobileTabs.displayName = 'SettingsMobileTabs';

export default SettingsMobileTabs;
