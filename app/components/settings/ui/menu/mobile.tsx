// import type definitions
import type { SettingsTabNames } from '../tab/desktop';

// import dependencies
import { useState } from 'react';
import { observer } from 'mobx-react-lite';
import { IoArrowBack } from 'react-icons/io5';
import { useTranslation } from 'react-i18next';

// import local files
import ManageTeam from '../../manage';
import SettingsAbout from '../../about';
import ManageApiTokens from '../../api';
import ManageInvites from '../../invite';
import SettingsAccount from '../../account';
import SettingsMobileTabs from '../tab/mobile';
import SettingsPersonalisation from '../../personalisation';
import { MemberPermissionBits } from '../../../../../shared/permissions/bitFlags';
import useMemberContext from '../../../../context/member';

const SettingsMobile = ({
  handleKeydown,
}: {
  handleKeydown: (event: KeyboardEvent | null, flag: boolean) => void;
}) => {
  const { t } = useTranslation();
  const [page, setPage] = useState('homepage');
  const handleTabChange = (page: SettingsTabNames) => setPage(page);
  const { member } = useMemberContext();

  const isAdmin = member?.role.hasPermission(
    MemberPermissionBits.ADMINISTRATOR
  );

  return (
    <div className="settings-mobile">
      <div className="settings-mobile-header">
        <div
          className="settings-back-button"
          onClick={() => {
            if (page === 'homepage') {
              return handleKeydown(null, true);
            }

            setPage('homepage');
          }}
        >
          <IoArrowBack className="settings-back-icon" />
        </div>
        <div className="settings-mobile-title">{t('settings.title')}</div>
      </div>

      {page === 'homepage' && (
        <SettingsMobileTabs
          handleTabChange={handleTabChange}
          isAdmin={isAdmin}
        />
      )}
      {page === 'Account' && <SettingsAccount />}
      {page === 'Appearance' && <SettingsPersonalisation />}
      {isAdmin && page === 'API Token' && <ManageApiTokens />}
      {isAdmin && page === 'Invites' && <ManageInvites />}
      {page === 'Manage Team' && <ManageTeam />}
      {page === 'About' && <SettingsAbout />}
    </div>
  );
};

SettingsMobile.displayName = 'SettingsMobile';

export default observer(SettingsMobile);
