// import dependencies
import { observer } from 'mobx-react-lite';
import { Button, Switch } from '@lunalytics/ui';
import { useTranslation } from 'react-i18next';

// import local files
import useAuthenticationContext from '../../../context/authentication';
import SettingsAuthenticationConfigureModal from '../../modal/settings/authentication/configure';
import useModalContext from '../../../context/modal';

const SettingsProviderAuthentication = ({ integration }) => {
  const { t } = useTranslation();
  const { openModal, closeModal } = useModalContext();

  const { getProvider, pauseProvider } = useAuthenticationContext();

  const provider = getProvider(integration.id);

  return (
    <div className="settings-auth-provider" key={integration.id}>
      <div className="settings-auth-provider-icon">
        <img
          src={integration.icon}
          className={`settings-auth-provider-img${integration.name === 'GitHub' ? ' github' : ''}`}
        />
      </div>
      <div className="settings-auth-provider-title">{integration.name}</div>
      <div className="settings-auth-provider-description">
        {integration.description}
      </div>
      <div className="settings-auth-provider-config">
        <Button
          variant="flat"
          onClick={() =>
            openModal(
              <SettingsAuthenticationConfigureModal
                provider={provider}
                integration={integration}
                closeModal={closeModal}
              />
            )
          }
        >
          {t('settings.authentication.configure')}
        </Button>
        <Switch
          onChange={() => {
            if (!provider) return;
            pauseProvider(provider?.provider, !provider?.enabled);
          }}
          checked={provider?.enabled}
          disabled={!provider}
        />
      </div>
    </div>
  );
};

export default observer(SettingsProviderAuthentication);
