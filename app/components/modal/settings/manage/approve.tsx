import '../styles.scss';

// import dependencies
import { toast } from 'react-toastify';
import { observer } from 'mobx-react-lite';
import { Trans, useTranslation } from 'react-i18next';
import { Button, Modal } from '@lunalytics/ui';

// import local files
import { createPostRequest } from '../../../../services/axios';
import useTeamContext from '../../../../context/team';

const MemberApproveModal = ({
  member,
  onClose,
  onSuccess,
  applicationUser = false,
}: {
  member: any;
  onClose: () => void;
  onSuccess?: () => void;
  applicationUser?: boolean;
}) => {
  const { t } = useTranslation();
  const { updateUserVerified } = useTeamContext();

  const handleConfirm = async () => {
    try {
      await createPostRequest('/api/user/access/approve', {
        email: member.email,
      });

      if (onSuccess) onSuccess();
      else updateUserVerified(member.email);

      toast.success(t('settings.modal.manage.approve.success'));
      onClose();
    } catch (error) {
      console.log(error);
      toast.error(t('settings.modal.manage.approve.error'));
    }
  };

  return (
    <Modal
      title={t('settings.modal.manage.approve.title')}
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
            id="manage-approve-button"
            onClick={handleConfirm}
          >
            {t('common.confirm')}
          </Button>
        </>
      }
      onClose={onClose}
      size="xs"
    >
      <Trans
        i18nKey={
          applicationUser
            ? 'settings.modal.manage.approve.descriptionApplication'
            : 'settings.modal.manage.approve.descriptionWorkspace'
        }
        values={{ email: member.email }}
        components={{
          highlight: <span className="settings-modal-member-emphasis" />,
        }}
      />
    </Modal>
  );
};

MemberApproveModal.displayName = 'MemberApproveModal';

export default observer(MemberApproveModal);
