import '../styles.scss';

// import dependencies
import { toast } from 'react-toastify';
import { Trans, useTranslation } from 'react-i18next';
import { Button, Modal } from '@lunalytics/ui';

// import local files
import useTeamContext from '../../../../context/team';
import { createPostRequest } from '../../../../services/axios';

const MemberDeleteModal = ({
  member,
  onClose,
}: {
  member: any;
  onClose: () => void;
}) => {
  const { t } = useTranslation();
  const { removeUser } = useTeamContext();

  const handleConfirm = async () => {
    try {
      await createPostRequest('/api/user/access/remove', {
        email: member.email,
      });

      removeUser(member.email);

      toast.success(t('settings.modal.manage.delete.success'));
      onClose();
    } catch (error: any) {
      toast.error(
        t(error.response?.data?.message || 'settings.modal.manage.delete.error')
      );
    }
  };

  return (
    <Modal
      title={t('settings.modal.manage.delete.title')}
      actions={
        <>
          <Button color="gray" variant="flat" onClick={onClose}>
            {t('common.cancel')}
          </Button>
          <Button color="red" variant="flat" onClick={handleConfirm}>
            {t('common.confirm')}
          </Button>
        </>
      }
      size="xs"
    >
      <Trans
        i18nKey={'settings.modal.manage.delete.descriptionApplicationUser'}
        values={{ email: member.email }}
        components={{
          highlight: <span className="settings-modal-member-emphasis" />,
        }}
      />
    </Modal>
  );
};

MemberDeleteModal.displayName = 'MemberDeleteModal';

export default MemberDeleteModal;
