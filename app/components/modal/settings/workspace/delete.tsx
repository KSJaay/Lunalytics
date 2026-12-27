import '../styles.scss';

// import dependencies
import { toast } from 'react-toastify';
import { Trans, useTranslation } from 'react-i18next';
import { Button, Modal } from '@lunalytics/ui';

// import local files
import { createPostRequest } from '../../../../services/axios';
import useWorkspaceMembersContext from '../../../../context/workspace/members';

const MemberDeleteModal = ({
  member,
  onClose,
}: {
  member: any;
  onClose: () => void;
}) => {
  const { t } = useTranslation();
  const { removeMember } = useWorkspaceMembersContext();

  const handleConfirm = async () => {
    try {
      await createPostRequest('/api/workspace/member/remove', {
        email: member.email,
      });

      removeMember(member.email);

      toast.success(t('navigation.modal.workspace.delete.success'));
      onClose();
    } catch (error: any) {
      toast.error(
        t(
          error.response?.data?.message ||
            'navigation.modal.workspace.delete.error'
        )
      );
    }
  };

  return (
    <Modal
      title={t('navigation.modal.workspace.delete.title')}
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
        i18nKey={'navigation.modal.workspace.delete.descriptionApplicationUser'}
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
