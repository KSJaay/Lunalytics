// import dependencies
import { toast } from 'react-toastify';
import { observer } from 'mobx-react-lite';
import { Button } from '@lunalytics/ui';
import { useTranslation } from 'react-i18next';

// import local files
import MembersTable from './member';
import useFetch from '../../../../hooks/useFetch';
import CreateInviteModal from '../../../modal/settings/invite';
import { MemberPermissionBits } from '../../../../../shared/permissions/bitFlags';
import useUserContext from '../../../../context/user';
import useModalContext from '../../../../context/modal';
import useWorkspaceMembersContext from '../../../../context/workspace/members';

const ManageTeam = () => {
  const { t } = useTranslation();
  const { openModal, closeModal } = useModalContext();
  const { teamMembers, setTeam } = useWorkspaceMembersContext();
  const { hasPermission } = useUserContext();

  const sortedMembers = teamMembers?.sort(
    (a, b) => a?.permission - b?.permission
  );

  const { isLoading } = useFetch({
    url: '/api/workspace/members',
    onSuccess: (data) => setTeam(data),
    onFailure: () => toast.error(t('settings.toast.fetchTeamMembersFailed')),
  });

  if (isLoading) {
    return (
      <div
        className="settings-account-container settings-account-loading"
        id="manage"
      />
    );
  }

  return (
    <div
      className="settings-account-container settings-account-scroll"
      id="manage"
    >
      {hasPermission(MemberPermissionBits.CREATE_INVITE) ? (
        <div className="settings-create-action settings-create-action-centered">
          <Button
            variant="flat"
            color="primary"
            onClick={() =>
              openModal(<CreateInviteModal closeModal={closeModal} />)
            }
          >
            {t('settings.manage.inviteMember')}
          </Button>
        </div>
      ) : null}

      <MembersTable members={sortedMembers} />
    </div>
  );
};

ManageTeam.displayName = 'ManageTeam';

export default observer(ManageTeam);
