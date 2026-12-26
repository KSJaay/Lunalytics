// import dependencies
import { toast } from 'react-toastify';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';

// import local files
import Loading from '../../ui/loading';
import useFetch from '../../../hooks/useFetch';
import { getProviderById } from '../../../../shared/constants/provider';
import useAuthenticationContext from '../../../context/authentication';

const SettingsAuthentication = () => {
  const { t } = useTranslation();
  const { config, setConfig } = useAuthenticationContext();

  const { isLoading } = useFetch({
    url: '/api/auth/config',
    onSuccess: (data) => {
      setConfig(data);
    },
    onFailure: () => {
      toast.error(t('settings.toast.fetchAuthConfigFailed'));
    },
  });

  if (isLoading) {
    return <Loading />;
  }

  return (
    <div
      className="settings-account-container settings-account-scroll"
      id="manage"
    >
      <div className="sat-header">
        <div className="settings-header-content">
          <div className="settings-subtitle settings-header-subtitle">
            {t('settings.connections.title')}
          </div>
          <div className="sat-subheader">
            {t('settings.connections.description')}
          </div>
        </div>
      </div>

      <div>
        {config.providers.length < 1 ? (
          <div>{t('settings.connections.noProviders')}</div>
        ) : (
          config.providers.map((providerId) => {
            const provider = getProviderById(providerId);

            if (!provider) return null;

            return <div key={provider.id}>{provider.name}</div>;
          })
        )}
      </div>
    </div>
  );
};

export default observer(SettingsAuthentication);
