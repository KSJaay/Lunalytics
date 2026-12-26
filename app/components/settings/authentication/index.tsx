// import type definitions
import type { ContextAuthenticationConfigProps } from '../../../../shared/types/context/authentication';

// import dependencies
import { toast } from 'react-toastify';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';

// import local files
import Loading from '../../ui/loading';
import SwitchWithText from '../../ui/switch';
import useFetch from '../../../hooks/useFetch';
import SettingsProviderAuthentication from './provider';
import { createPostRequest } from '../../../services/axios';
import { providers } from '../../../../shared/constants/provider';
import useAuthenticationContext from '../../../context/authentication';

const SettingsAuthentication = () => {
  const { t } = useTranslation();
  const { setProviders, config, setConfig, setConfigUsingKey } =
    useAuthenticationContext();

  const { isLoading } = useFetch({
    url: '/api/providers',
    onSuccess: (data) => {
      setProviders(data);
    },
    onFailure: () => {
      toast.error(t('settings.toast.fetchProvidersFailed'));
    },
  });

  const { isLoading: isConfigLoading } = useFetch({
    url: '/api/auth/config',
    onSuccess: (data) => {
      setConfig(data);
    },
    onFailure: () => {
      toast.error(t('settings.toast.fetchAuthConfigFailed'));
    },
  });

  const handleSwitchChange = async (
    key: keyof ContextAuthenticationConfigProps,
    value: boolean
  ) => {
    try {
      if (!config.sso && key === 'nativeSignin') {
        return toast.error(t('settings.toast.ssoRequiredForNativeLogin'));
      }

      await createPostRequest('/api/auth/config/update', {
        [key]: value,
      });

      setConfigUsingKey(key, value);

      toast.success(t('settings.toast.authConfigUpdated'));
    } catch (error: any) {
      if (error?.response?.data?.error) {
        return toast.error(t(error.response.data.error));
      }

      toast.error(t('settings.toast.authConfigUpdateFailed'));
    }
  };

  if (isLoading || isConfigLoading) {
    return <Loading />;
  }

  return (
    <div
      className="settings-account-container settings-account-scroll"
      id="manage"
    >
      {/* <div className="sat-header">
        <div style={{ flex: 1 }}>
          <div className="settings-subtitle" style={{ margin: '0px' }}>
            Authentication
          </div>
          <div className="sat-subheader">
            Configure authentication options for Lunalytics.
          </div>
        </div>
      </div> */}

      <div className="settings-auth-switches">
        <SwitchWithText
          id="settings-auth-allow-registration-switch"
          label={t('settings.authentication.allowRegistration')}
          name="allowRegistration"
          shortDescription={t(
            'settings.authentication.allowRegistrationDescription'
          )}
          checked={config.register}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            handleSwitchChange('register', e.target.checked)
          }
        />

        <SwitchWithText
          id="settings-auth-allow-native-login-switch"
          label={t('settings.authentication.allowNativeLogin')}
          name="allowNativeLogin"
          shortDescription={t(
            'settings.authentication.allowNativeLoginDescription'
          )}
          checked={!config.sso ? true : config.nativeSignin}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            handleSwitchChange('nativeSignin', e.target.checked)
          }
        />
      </div>

      <div>
        <div className="settings-subtitle">
          {t('settings.authentication.oauthProviders')}
        </div>
        <div className="settings-auth-providers">
          {providers.map((integration) => (
            <SettingsProviderAuthentication
              key={integration.id}
              integration={integration}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default observer(SettingsAuthentication);
