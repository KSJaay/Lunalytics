import '../delete.scss';

// import dependencies
import { Button, Modal } from '@lunalytics/ui';
import { Trans, useTranslation } from 'react-i18next';

interface StatusDeleteModalProps {
  closeModal: () => void;
  deleteStatusPage: () => void;
  title: string;
}

const StatusDeleteModal = ({
  closeModal,
  deleteStatusPage,
  title,
}: StatusDeleteModalProps) => {
  const { t } = useTranslation();

  return (
    <Modal
      title={t('common.areYouSure')}
      actions={
        <>
          <Button onClick={closeModal} color="gray">
            {t('common.close')}
          </Button>
          <Button
            color="green"
            variant="flat"
            id="status-page-delete-button"
            onClick={() => {
              deleteStatusPage();
              closeModal();
            }}
          >
            {t('common.delete')}
          </Button>
        </>
      }
      size="xs"
    >
      <Trans
        i18nKey="status.deleteModal.description"
        values={{ name: title }}
        components={{
          name: <span className="modal-delete-name" />,
          warning: <span className="modal-delete-warning" />,
        }}
      />
    </Modal>
  );
};

StatusDeleteModal.displayName = 'StatusDeleteModal';

export default StatusDeleteModal;
