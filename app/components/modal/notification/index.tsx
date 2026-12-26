import './styles.scss';

// import type definitions
import type { NotificationProps } from '../../../../shared/types/notifications';

// import dependencies
import { useEffect } from 'react';
import { toast } from 'react-toastify';
import { Button, Modal } from '@lunalytics/ui';
import { useTranslation } from 'react-i18next';

// import local files
import NotificationModalPayload from './payload';
import NotificationModalType from './dropdown/type';
import { createPostRequest } from '../../../services/axios';
import NotificationModalPlatform from './dropdown/platform';
import useNotificationForm from '../../../hooks/useNotificationForm';
import NotificationsTemplates from '../../../../shared/notifications';
import NotificationRenderer from '../../notifications/content/renderer';
import { EmailComponent } from '../../notifications/content';

interface NotificationModalProps {
  values?: NotificationProps;
  isEdit?: boolean;
  closeModal: () => void;
  addNotification: (notification: NotificationProps) => void;
}

const NotificationModal = ({
  values,
  isEdit,
  closeModal,
  addNotification,
}: NotificationModalProps) => {
  const { t } = useTranslation();
  const { inputs, errors, handleInput, handleSubmit } = useNotificationForm(
    values,
    isEdit,
    closeModal
  );

  useEffect(() => {
    const handleKeydown = (event: KeyboardEvent) => {
      if (event?.key === 'Escape' || event?.key === 'Esc') {
        closeModal();
      }
    };

    document.addEventListener('keydown', handleKeydown);

    return () => {
      document.removeEventListener('keydown', handleKeydown);
    };
  }, []);

  type Platform = keyof typeof NotificationsTemplates;
  type MessageType = keyof (typeof NotificationsTemplates)[Platform];

  const platform = inputs.platform as Platform;
  const messageType = inputs.messageType as MessageType;

  const message = NotificationsTemplates[platform]?.[messageType] || 'basic';

  const testNotification = async () => {
    try {
      await createPostRequest('/api/notification/test', inputs);
      toast.success(t('notification.testSuccess'));
      return;
    } catch (error) {
      console.error('Error sending test notification:', error);
      toast.error(t('notification.testFailed'));
      return;
    }
  };

  return (
    <Modal
      title={isEdit ? t('notification.edit') : t('notification.add')}
      actions={
        <div className="notification-modal-actions">
          <div>
            <Button color="gray" variant="flat" onClick={testNotification}>
              {t('notification.test')}
            </Button>
          </div>

          <div className="notification-modal-actions-buttons">
            <Button color="red" variant="flat" onClick={closeModal}>
              {t('common.cancel')}
            </Button>
            <Button
              color="green"
              variant="flat"
              onClick={() => handleSubmit(addNotification)}
              id="notification-create-button"
            >
              {isEdit ? t('common.update') : t('common.create')}
            </Button>
          </div>
        </div>
      }
      onClose={closeModal}
      size="xl"
    >
      {errors['general'] && (
        <div className="input-error-general">{errors['general']}</div>
      )}

      <NotificationModalPlatform
        isEdit={isEdit}
        setPlatform={handleInput}
        platform={inputs.platform}
      />

      <NotificationRenderer
        isEdit={false}
        inputs={inputs as NotificationProps}
        errors={errors}
        handleInput={handleInput}
      />

      <NotificationModalType
        messageType={inputs.messageType}
        setMessageType={handleInput}
      />

      <label className="input-label">{t('notification.input.payload')}</label>

      {inputs.platform !== 'Email' && (
        <NotificationModalPayload message={message} />
      )}

      {inputs.platform === 'Email' && (
        <EmailComponent type={inputs.messageType} />
      )}
    </Modal>
  );
};

NotificationModal.displayName = 'NotificationModal';

export default NotificationModal;
