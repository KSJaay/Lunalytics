import './../ui/tab/tab.scss';
import './style.scss';

import { Button } from '@lunalytics/ui';
import { useTranslation } from 'react-i18next';

// import local files
import SettingsAccountDesktopItem from './item/desktop';
import SettingsAccountMobileItem from './item/mobile';
import SettingsAccountAvatar from './avatar';

const SettingsAccount = () => {
  const { t } = useTranslation();

  const accountItems = [
    {
      title: t('common.email'),
      id: 'email',
    },
    {
      title: t('common.username'),
      modalTitle: t('settings.account.editUsername'),
      id: 'displayName',
      canEdit: true,
    },
    {
      title: t('common.password'),
      modalTitle: t('settings.account.changePassword'),
      id: 'password',
      canEdit: true,
    },
    {
      title: t('settings.account.transferOwnership'),
      id: 'transfer',
      description: t('settings.account.transferOwnershipDescription'),
      customButton: (
        <div className="settings-account-item-buttons">
          <Button color="red">{t('settings.account.transferOwnership')}</Button>
        </div>
      ),
      ownerOnly: true,
    },
    {
      title: t('settings.account.deleteAccount'),
      id: 'delete',
      description: t('settings.account.deleteAccountDescription'),
      customButton: (
        <div className="settings-account-item-buttons">
          <Button color="red" variant="outline" id="delete-account-button">
            {t('settings.account.deleteAccount')}
          </Button>
        </div>
      ),
      fontColor: 'red',
    },
  ];

  return (
    <div className="settings-account-container">
      <SettingsAccountAvatar />

      <span className="mobile-hidden">
        {accountItems.map((item) => (
          <SettingsAccountDesktopItem key={item.id} {...item} />
        ))}
      </span>

      <span className="settings-account-mobile-container mobile-shown">
        {accountItems.map((item) => (
          <SettingsAccountMobileItem key={item.id} {...item} />
        ))}
      </span>
    </div>
  );
};

export default SettingsAccount;
