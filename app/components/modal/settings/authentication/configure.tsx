import '../styles.scss';

import { useState } from 'react';
import { toast } from 'react-toastify';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';
import { Alert, Button, Input, Modal } from '@lunalytics/ui';
import { IoMdEye, IoMdEyeOff } from 'react-icons/io';

// import local filse
import useCurrentUrl from '../../../../hooks/useCurrentUrl';
import { createPostRequest } from '../../../../services/axios';
import useAuthenticationContext from '../../../../context/authentication';

interface SettingsAuthenticationConfigureModalProps {
  closeModal: () => void;
  integration: any;
  provider: any;
}

const SettingsAuthenticationConfigureModal = ({
  closeModal,
  integration,
  provider,
}: SettingsAuthenticationConfigureModalProps) => {
  const { t } = useTranslation();
  const [showPassword, setShowPassword] = useState(false);
  const [values, setValues] = useState({
    clientId: provider?.clientId || '',
    clientSecret: provider?.clientSecret || '',
    authUrl: provider?.data?.authUrl || '',
    tokenUrl: provider?.data?.tokenUrl || '',
    userInfoUrl: provider?.data?.userInfoUrl || '',
    name: provider?.data?.name || '',
  });

  const currentUrl = useCurrentUrl();
  const { addProvider } = useAuthenticationContext();

  const handleSumbit = async () => {
    try {
      const data = {
        provider: integration.id,
        clientId: values.clientId,
        clientSecret: values.clientSecret,
        enabled: true,
        data: {
          tokenUrl: values.tokenUrl,
          name: values.name,
          authUrl: values.authUrl,
          userInfoUrl: values.userInfoUrl,
        },
      };

      const provider = await createPostRequest(
        '/api/providers/configure',
        data
      );
      addProvider(provider.data);
      closeModal();

      toast.success(t('settings.modal.authentication.configured'));
    } catch (error: any) {
      if (error?.response?.data?.error) {
        return toast.error(t(error.response.data.error));
      }

      toast.error(t('common.error.somethingWentWrong'));
    }
  };

  return (
    <Modal
      title={t('settings.modal.authentication.configureTitle', {
        name: integration.name,
      })}
      actions={
        <>
          <Button color="red" variant="flat" onClick={closeModal}>
            {t('common.cancel')}
          </Button>
          <Button color="green" variant="flat" onClick={handleSumbit}>
            {t('common.confirm')}
          </Button>
        </>
      }
      onClose={closeModal}
    >
      {integration.id === 'custom' && (
        <>
          <Input
            id="name"
            title={t('common.name')}
            value={values.name}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setValues((prev) => ({ ...prev, name: e.target.value }))
            }
            isRequired
          />

          <Input
            id="auth-url"
            title={t('settings.modal.authentication.authUrl')}
            value={values.authUrl}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setValues((prev) => ({ ...prev, authUrl: e.target.value }))
            }
            isRequired
          />

          <Input
            id="token-url"
            title={t('settings.modal.authentication.tokenUrl')}
            value={values.tokenUrl}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setValues((prev) => ({ ...prev, tokenUrl: e.target.value }))
            }
            isRequired
          />

          <Input
            id="user-info-url"
            title={t('settings.modal.authentication.userInfoUrl')}
            value={values.userInfoUrl}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setValues((prev) => ({ ...prev, userInfoUrl: e.target.value }))
            }
            isRequired
          />
        </>
      )}
      <Input
        id="client-id"
        title={t('settings.modal.authentication.clientId')}
        value={values.clientId}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setValues((prev) => ({ ...prev, clientId: e.target.value }))
        }
        isRequired
      />

      <Input
        id={`client-secret`}
        title={t('settings.modal.authentication.clientSecret')}
        value={values.clientSecret}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setValues((prev) => ({ ...prev, clientSecret: e.target.value }))
        }
        type={showPassword ? 'text' : 'password'}
        iconRight={
          <div onClick={() => setShowPassword((prev) => !prev)}>
            {showPassword ? (
              <IoMdEyeOff className="settings-modal-password-icon" />
            ) : (
              <IoMdEye className="settings-modal-password-icon" />
            )}
          </div>
        }
        isRequired
      />

      <div className="settings-modal-authentication-redirect">
        <Alert
          status="warning"
          title={t('settings.modal.authentication.redirectUrl')}
          description={`${currentUrl}/api/auth/callback/${integration.id}`}
        />
      </div>
      <div>{t('settings.modal.authentication.redirectUrlDescription')}</div>
    </Modal>
  );
};

export default observer(SettingsAuthenticationConfigureModal);
