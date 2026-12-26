import './avatar.scss';
import '../styles.scss';

// import dependencies
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { Trans, useTranslation } from 'react-i18next';
import { Alert, Button, Input, Modal } from '@lunalytics/ui';

// import local files
import { createPostRequest } from '../../../../services/axios';

const SettingsAccountDeleteModal = ({
  closeModal,
}: {
  closeModal: () => void;
}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const confirmPhrase = t('settings.modal.account.delete.confirmPhrase');

  const handleDeleteAccount = async () => {
    try {
      const deleteConfirm = (
        document.getElementById(
          'settings-delete-account-confirm'
        ) as HTMLInputElement | null
      )?.value;

      if (
        deleteConfirm?.toLowerCase().trim() !== confirmPhrase.toLowerCase()
      ) {
        toast.error(
          t('settings.modal.account.enterToConfirm', { phrase: confirmPhrase })
        );
        return;
      }

      const query = await createPostRequest('/api/user/delete/account');

      if (query.status === 200) {
        toast.success(t('settings.modal.account.delete.success'));
        closeModal();
        return navigate('/login');
      }

      toast.error(t('common.error.somethingWentWrong'));
    } catch (error: any) {
      if (error.response?.status === 403) {
        return toast.error(t(error.response.data));
      }

      toast.error(t('common.error.somethingWentWrong'));
    }
  };

  return (
    <Modal
      title={t('settings.modal.account.delete.title')}
      actions={
        <>
          <Button
            id="delete-account-cancel-button"
            color="gray"
            onClick={closeModal}
          >
            {t('common.cancel')}
          </Button>
          <Button
            id="delete-account-confirm-button"
            color="red"
            variant="flat"
            onClick={handleDeleteAccount}
          >
            {t('settings.modal.account.delete.button')}
          </Button>
        </>
      }
      size="xs"
    >
      <Alert
        status="error"
        title={t('common.warning')}
        description={t('settings.modal.account.irreversibleWarning')}
      />

      <Input
        id="settings-delete-account-confirm"
        title={
          <div className="settings-modal-confirm-label">
            <Trans
              i18nKey="settings.modal.account.verifyLabel"
              values={{ phrase: confirmPhrase }}
              components={{ highlight: <span /> }}
            />
          </div>
        }
      />

      <div className="settings-modal-warning">
        {t('settings.modal.account.delete.description')}
      </div>
    </Modal>
  );
};

SettingsAccountDeleteModal.displayName = 'SettingsAccountDeleteModal';

export default SettingsAccountDeleteModal;
