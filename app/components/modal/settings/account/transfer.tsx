import './avatar.scss';
import '../styles.scss';

// import dependencies
import { toast } from 'react-toastify';
import { observer } from 'mobx-react-lite';
import { Trans, useTranslation } from 'react-i18next';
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
  const { t } = useTranslation();
  const { teamMembers, setTeam } = useTeamContext();
  const { user } = useUserContext();
  const confirmPhrase = t('settings.modal.account.transfer.confirmPhrase');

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
    onFailure: () =>
      toast.error(t('settings.modal.account.transfer.fetchMembersError')),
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
      title={t('settings.modal.account.transfer.title')}
      actions={
        <>
          <Button color="red" variant="flat" onClick={closeModal}>
            {t('common.cancel')}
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
                transferConfirm.toLowerCase().trim() !==
                confirmPhrase.toLowerCase()
              ) {
                return toast.error(
                  t('settings.modal.account.enterToConfirm', {
                    phrase: confirmPhrase,
                  })
                );
              }

              handleTransferAccount(selectedId, closeModal);
            }}
          >
            {t('common.confirm')}
          </Button>
        </>
      }
      onClose={closeModal}
      size="xs"
    >
      <Alert
        status="error"
        title={t('common.warning')}
        description={t('settings.modal.account.irreversibleWarning')}
      />

      <div className="settings-modal-transfer-label">
        {t('settings.modal.account.transfer.selectMemberLabel')}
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
          {selectedId || t('settings.modal.account.transfer.selectMember')}
        </Dropdown.Trigger>
        <Dropdown.List isOpen={dropdownIsOpen} fullWidth>
          {dropdownItems}
        </Dropdown.List>
      </Dropdown.Container>

      <Input
        id="settings-transfer-confirm"
        title={
          <div className="settings-modal-confirm-label">
            <Trans
              i18nKey="settings.modal.account.verifyLabel"
              values={{ phrase: confirmPhrase }}
              components={{ highlight: <span /> }}
            />
          </div>
        }
      />

      <div className="settings-modal-warning">
        {t('settings.modal.account.transfer.description')}
      </div>
    </Modal>
  );
};

SettingsAccountTransferModal.displayName = 'SettingsAccountTransferModal';

export default observer(SettingsAccountTransferModal);
