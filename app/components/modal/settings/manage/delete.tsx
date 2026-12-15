import '../styles.scss';

// import dependencies
import { toast } from 'react-toastify';
import { Button, Modal } from '@lunalytics/ui';

// import local files
import useTeamContext from '../../../../context/team';
import { createPostRequest } from '../../../../services/axios';

const MemberDeleteModal = ({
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
  const { removeUser } = useTeamContext();

  const handleConfirm = async () => {
    try {
      await createPostRequest('/api/user/access/remove', {
        email: member.email,
      });

      if (onSuccess) onSuccess();
      else removeUser(member.email);

      toast.success('User has been removed successfully.');
      onClose();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Error removing user.");
    }
  };

  return (
    <Modal
      title="Remove user?"
      actions={
        <>
          <Button color="gray" variant="flat" onClick={onClose}>
            Cancel
          </Button>
          <Button color="red" variant="flat" onClick={handleConfirm}>
            Confirm
          </Button>
        </>
      }
      size="xs"
    >
      By confirming you will be removing
      <span className="settings-modal-member-emphasis"> {member.email}</span> from the
      application. Their account will be removed from the database.
      {applicationUser && ' Their workspace memberships and API tokens will also be removed.'}
    </Modal>
  );
};

MemberDeleteModal.displayName = 'MemberDeleteModal';

export default MemberDeleteModal;
