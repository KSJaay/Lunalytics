import { Button, Modal } from '@lunalytics/ui';
import { useTranslation } from 'react-i18next';

const ArchiveIncidentModal = ({
  handleArchive,
  closeModal,
}: {
  handleArchive: () => void;
  closeModal: () => void;
}) => {
  const { t } = useTranslation();

  return (
    <Modal
      title={t('incident.archiveModal.title')}
      size="xs"
      actions={
        <>
          <Button
            id="incident-archive-modal-cancel-button"
            color="green"
            variant="flat"
            onClick={closeModal}
          >
            {t('common.cancel')}
          </Button>
          <Button
            id="incident-archive-modal-confirm-button"
            color="red"
            variant="flat"
            onClick={handleArchive}
          >
            {t('incident.archiveModal.confirm')}
          </Button>
        </>
      }
      onClose={closeModal}
    >
      <div>
        {t('incident.archiveModal.description')}
        <br />
        {t('common.irreversibleAction')}
      </div>
    </Modal>
  );
};

export default ArchiveIncidentModal;
