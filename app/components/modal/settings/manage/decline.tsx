import '../styles.scss';

// import dependencies
import { toast } from 'react-toastify';
import { Trans, useTranslation } from 'react-i18next';
import { Button, Modal } from '@lunalytics/ui';

// import local files
import useTeamContext from '../../../../context/team';
import { createPostRequest } from '../../../../services/axios';

const MemberDeclineModal = ({
  member,
  onClose,
  onSuccess,
}: {
  member: any;
  onClose: () => void;
  onSuccess?: () => void;
}) => {
  const { t } = useTranslation();
  const { removeUser } = useTeamContext();

  const handleConfirm = async () => {
    try {
      await createPostRequest('/api/user/access/decline', {
        email: member.email,
      });

      if (onSuccess) onSuccess();
      else removeUser(member.email);

      toast.success(t('settings.modal.manage.decline.success'));
      onClose();
    } catch (error: any) {
      toast.error(
        t(
          error.response?.data?.message ||
            'settings.modal.manage.decline.error'
        )
      );
    }
  };

  return (
    <Modal
      title={t('settings.modal.manage.decline.title')}
      actions={
        <>
          <Button
            color="red"
            variant="flat"
            id="manage-cancel-button"
            onClick={onClose}
          >
            {t('common.cancel')}
          </Button>
          <Button
            color="green"
            variant="flat"
            id="manage-decline-button"
            onClick={handleConfirm}
          >
            {t('common.confirm')}
          </Button>
        </>
      }
      size="xs"
    >
      <Trans
        i18nKey="settings.modal.manage.decline.description"
        values={{ email: member.email }}
        components={{
          highlight: <span className="settings-modal-member-emphasis" />,
        }}
      />
    </Modal>
  );
};

MemberDeclineModal.displayName = 'MemberDeclineModal';

export default MemberDeclineModal;
