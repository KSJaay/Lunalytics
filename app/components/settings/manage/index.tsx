// import dependencies
import { toast } from 'react-toastify';
import { observer } from 'mobx-react-lite';
import { Button } from '@lunalytics/ui';
import { useTranslation } from 'react-i18next';

// import local files
import MembersTable from './member';
import useFetch from '../../../hooks/useFetch';
import useTeamContext from '../../../context/team';
import CreateInviteModal from '../../modal/settings/invite';
import { MemberPermissionBits } from '../../../../shared/permissions/bitFlags';
import useUserContext from '../../../context/user';
import useModalContext from '../../../context/modal';

const ManageTeam = () => {
  const { t } = useTranslation();
  const { openModal, closeModal } = useModalContext();
  const { teamMembers, setTeam } = useTeamContext();
  const { hasPermission } = useUserContext();

  const sortedMembers = teamMembers
    ?.sort((a, b) => a?.permission - b?.permission)
    .sort((a, b) => +b?.isVerified - +a?.isVerified);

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
      {/* <div className="sat-header">
        <div style={{ flex: 1 }}>
          <div className="settings-subtitle" style={{ margin: '0px' }}>
            Manage Team
          </div>
          <div className="sat-subheader">
            Manage your team members and their permissions.
          </div>
        </div>
        {hasPermission(MemberPermissionBits.CREATE_INVITE) ? (
          <div className="sat-create-btn">
            <Button
              variant="flat"
              color="primary"
              onClick={() =>
                openModal(<CreateInviteModal closeModal={closeModal} />)
              }
            >
              Invite Member
            </Button>
          </div>
        ) : null}
      </div> */}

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
