import { useTranslation } from 'react-i18next';

const tabs = (isAdmin: boolean) => [
  { title: 'settings.tabs.general', items: ['Account', 'Appearance'] },
  {
    title: 'settings.tabs.workspace',
    items: isAdmin
      ? ['API Token', 'Authentication', 'Invites', 'Manage Team', 'About']
      : ['Manage Team', 'About'],
  },
];

export type SettingsTabNames =
  | 'Account'
  | 'Appearance'
  | 'API Token'
  | 'Authentication'
  | 'Invites'
  | 'Manage Team'
  | 'About';

export const settingsTabLabels: Record<SettingsTabNames, string> = {
  Account: 'settings.tabs.account',
  Appearance: 'settings.tabs.appearance',
  'API Token': 'settings.tabs.apiToken',
  Authentication: 'settings.tabs.authentication',
  Invites: 'settings.tabs.invites',
  'Manage Team': 'settings.tabs.manageTeam',
  About: 'settings.tabs.about',
};

const SettingsTab = ({
  tab,
  handleTabUpdate,
  isAdmin = false,
}: {
  tab: SettingsTabNames;
  handleTabUpdate: (tab: SettingsTabNames) => void;
  isAdmin?: boolean;
}) => {
  const { t } = useTranslation();

  const tabsList = tabs(isAdmin).map(({ title, items }) => {
    const itemsList = items.map((name) => {
      const active = name === tab;
      return (
        <div
          key={name}
          className={`settings-tab-text ${active ? 'active' : ''}`}
          onClick={() => handleTabUpdate(name as SettingsTabNames)}
          id={`${name.toLowerCase().replace(/\s+/g, '-')}-tab`}
        >
          {t(settingsTabLabels[name as SettingsTabNames])}
        </div>
      );
    });

    return (
      <div key={title}>
        {title && <div className="settings-tab-title">{t(title)}</div>}
        <div>{itemsList}</div>
      </div>
    );
  });

  return <div className="settings-tab">{tabsList}</div>;
};

SettingsTab.displayName = 'SettingsTab';

export default SettingsTab;
