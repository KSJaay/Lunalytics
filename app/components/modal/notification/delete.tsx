import '../delete.scss';

// import dependencies
import { Button, Modal } from '@lunalytics/ui';
import { useTranslation } from 'react-i18next';

interface NotificationDeleteModalProps {
  name: string;
  handleClose: () => void;
  handleConfirm: () => void;
}

const NotificationDeleteModal = ({
  name,
  handleClose,
  handleConfirm,
}: NotificationDeleteModalProps) => {
  const { t } = useTranslation();

  return (
    <Modal
      title="Are you absolutely sure?"
      actions={
        <>
          <Button color="gray" onClick={handleClose}>
            {t('common.cancel')}
          </Button>
          <Button
            color="red"
            variant="flat"
            onClick={handleConfirm}
            id="notification-delete-confirm"
          >
            {t('common.confirm')}
          </Button>
        </>
      }
      size="xs"
    >
      {t('notification.delete_modal_start')}{' '}
      <span className="modal-delete-name">
        {name} {t('common.notification')}
      </span>{' '}
      {t('notification.delete_modal_middle')}{' '}
      <span className="modal-delete-warning">
        {t('notification.delete_modal_end')}
      </span>
    </Modal>
  );
};

NotificationDeleteModal.displayName = 'NotificationDeleteModal';

export default NotificationDeleteModal;
