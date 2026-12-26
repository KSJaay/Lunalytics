// import dependencies
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { observer } from 'mobx-react-lite';
import { Button, Input, Modal } from '@lunalytics/ui';

// import local files
import handleChangeUsername from '../../../../handlers/settings/account/username';
import useUserContext from '../../../../context/user';

interface SettingsAccountUsernameModalProps {
  title: string;
  modalTitle: string;
  id: string;
  value: string;
  closeModal: () => void;
}

const SettingsAccountUsernameModal = ({
  title,
  modalTitle,
  id,
  value,
  closeModal,
}: SettingsAccountUsernameModalProps) => {
  const { t } = useTranslation();
  const [error, setError] = useState<string | null>(null);
  const { updateUsingKey } = useUserContext();

  const handleError = (error: string) => {
    setError(error);
  };

  const submit = async () => {
    const inputElement = document.getElementById(
      `settings-edit-${id}`
    ) as HTMLInputElement | null;

    if (!inputElement) {
      setError(t('settings.modal.account.username.inputNotFound'));
      return;
    }

    const value = inputElement.value;
    console.log('value', value);
    const query = await handleChangeUsername(value, handleError, closeModal);

    if (query === true) {
      updateUsingKey('displayName', value);
    }
  };

  return (
    <Modal
      title={modalTitle}
      actions={
        <>
          <Button color="red" variant="flat" onClick={closeModal}>
            {t('common.cancel')}
          </Button>
          <Button color="green" variant="flat" onClick={submit}>
            {t('common.update')}
          </Button>
        </>
      }
      onClose={closeModal}
      size="xs"
    >
      <Input
        id={`settings-edit-${id}`}
        title={title}
        defaultValue={value}
        error={error && t(error)}
      />
    </Modal>
  );
};

SettingsAccountUsernameModal.displayName = 'SettingsAccountUsernameModal';

export default observer(SettingsAccountUsernameModal);
