import { Button, Modal } from '@lunalytics/ui';
import { useTranslation } from 'react-i18next';

const DeleteIncidentModal = ({
  handleDelete,
  closeModal,
}: {
  handleDelete: () => void;
  closeModal: () => void;
}) => {
  const { t } = useTranslation();

  return (
    <Modal
      title={t('incident.deleteModal.title')}
      actions={
        <>
          <Button
            id="incident-delete-modal-cancel-button"
            color="gray"
            onClick={closeModal}
          >
            {t('common.cancel')}
          </Button>
          <Button
            id="incident-delete-modal-confirm-button"
            color="red"
            variant="flat"
            onClick={handleDelete}
          >
            {t('common.delete')}
          </Button>
        </>
      }
      size="xs"
      onClose={closeModal}
    >
      <div>
        {t('incident.deleteModal.description')}
        <br />
        {t('common.irreversibleAction')}
      </div>
    </Modal>
  );
};

export default DeleteIncidentModal;
