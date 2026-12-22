import './avatar.scss';
import '../styles.scss';

// import dependencies
import { toast } from 'react-toastify';
import { observer } from 'mobx-react-lite';
import { Alert, Button, Input, Modal } from '@lunalytics/ui';

// import local files
import Dropdown from '../../../ui/dropdown';
import useFetch from '../../../../hooks/useFetch';
import useTeamContext from '../../../../context/team';
import useDropdown from '../../../../hooks/useDropdown';
import handleTransferAccount from '../../../../handlers/settings/account/transfer';
import useUserContext from '../../../../context/user';

const SettingsAccountTransferModal = ({
  closeModal,
}: {
  closeModal: () => void;
}) => {
  const { teamMembers, setTeam } = useTeamContext();
  const { user } = useUserContext();

  const { dropdownIsOpen, selectedId, toggleDropdown, handleDropdownSelect } =
    useDropdown();

  const sortedMembers = teamMembers
    ?.sort((a, b) => a?.permission - b?.permission)
    .filter((member) => member.isVerified);

  const { isLoading } = useFetch({
    url: '/api/workspace/members',
    onSuccess: (data) => {
      const filteredMembers = data?.filter(
        (member: any) => member.email !== user.email
      );

      setTeam(filteredMembers);
    },
    onFailure: () => toast.error("Couldn't fetch team members"),
  });

  if (isLoading) return null;

  const dropdownItems = sortedMembers.map((member) => (
    <Dropdown.Item
      key={member.email}
      onClick={() => {
        handleDropdownSelect(member.email);
        toggleDropdown();
      }}
      showDot
      isSelected={selectedId === member.email}
      dotColor="primary"
    >
      {member.email}
    </Dropdown.Item>
  ));

  return (
    <Modal
      title="Transfer ownership"
      actions={
        <>
          <Button color="red" variant="flat" onClick={closeModal}>
            Cancel
          </Button>
          <Button
            color="green"
            variant="flat"
            onClick={() => {
              const transferConfirm = (
                document.getElementById(
                  'settings-transfer-confirm'
                ) as HTMLInputElement
              ).value;

              if (
                transferConfirm.toLowerCase().trim() !== 'transfer ownership'
              ) {
                return toast.error('Enter transfer ownership to confirm.');
              }

              handleTransferAccount(selectedId, closeModal);
            }}
          >
            Confirm
          </Button>
        </>
      }
      onClose={closeModal}
      size="xs"
    >
      <Alert
        status="error"
        title="Warning"
        description="The following action is not reversible. Please be certain before you proceed."
      />

      <div className="settings-modal-transfer-label">
        Select member to transfer ownership
      </div>

      <Dropdown.Container
        position="center"
        isOpen={dropdownIsOpen}
        toggleDropdown={toggleDropdown}
        id="home-menu-layout"
      >
        <Dropdown.Trigger
          isOpen={dropdownIsOpen}
          toggleDropdown={toggleDropdown}
          asInput
        >
          {selectedId || 'Select member'}
        </Dropdown.Trigger>
        <Dropdown.List isOpen={dropdownIsOpen} fullWidth>
          {dropdownItems}
        </Dropdown.List>
      </Dropdown.Container>

      <Input
        id="settings-transfer-confirm"
        title={
          <div className="settings-modal-confirm-label">
            To verify, type{' '}
            <span>transfer ownership</span> below:
          </div>
        }
      />

      <div className="settings-modal-warning">
        By continuing, you acknowledge that the application will be transferred
        to the selected user.
      </div>
    </Modal>
  );
};

SettingsAccountTransferModal.displayName = 'SettingsAccountTransferModal';

export default observer(SettingsAccountTransferModal);
