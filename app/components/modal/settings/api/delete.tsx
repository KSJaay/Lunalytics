import { toast } from 'react-toastify';
import { observer } from 'mobx-react-lite';
import { Trans, useTranslation } from 'react-i18next';

import useTokensContext from '../../../../context/tokens';
import { createPostRequest } from '../../../../services/axios';
import { Button, Modal } from '@lunalytics/ui';
import useModalContext from '../../../../context/modal';

const SettingsApiCloseModal = ({
  tokenId = '',
  tokenName = '',
}: {
  tokenId?: string;
  tokenName?: string;
}) => {
  const { t } = useTranslation();
  const { removeToken } = useTokensContext();
  const { closeModal } = useModalContext();

  const handleDelete = async () => {
    try {
      await createPostRequest(`/api/tokens/delete`, { token: tokenId });

      removeToken(tokenId);

      closeModal();
    } catch (error: any) {
      if (error.response.status === 401) {
        closeModal();
        return;
      }

      toast.error(t('settings.modal.api.delete.error'));
    }
  };

  return (
    <Modal
      title={t('settings.modal.api.delete.title')}
      actions={
        <>
          <Button
            color="red"
            variant="flat"
            id="manage-close-button"
            onClick={closeModal}
          >
            {t('common.close')}
          </Button>
          <Button
            color="green"
            variant="flat"
            id="manage-create-button"
            onClick={handleDelete}
          >
            {t('common.delete')}
          </Button>
        </>
      }
      onClose={closeModal}
      size="xs"
    >
      <Trans
        i18nKey="settings.modal.api.delete.confirm"
        values={{ name: tokenName }}
        components={{ bold: <b /> }}
      />
      <br />
      {t('common.irreversibleAction')}
    </Modal>
  );
};

SettingsApiCloseModal.displayName = 'SettingsApiCloseModal';

export default observer(SettingsApiCloseModal);
