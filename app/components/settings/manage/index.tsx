// import dependencies
import { toast } from 'react-toastify';
import { observer } from 'mobx-react-lite';
import { Button } from '@lunalytics/ui';
import { useTranslation } from 'react-i18next';

// import local files
import MembersTable from './user';
import useFetch from '../../../hooks/useFetch';
import useTeamContext from '../../../context/team';
import useUserContext from '../../../context/user';
import useModalContext from '../../../context/modal';
import CreateInviteModal from '../../modal/settings/invite';
import { UserPermissionBits } from '../../../../shared/permissions/bitFlags';

const ManageTeam = () => {
  const { t } = useTranslation();
  const { openModal, closeModal } = useModalContext();
  const { teamMembers, setTeam } = useTeamContext();
  const { hasPermission } = useUserContext();

  const sortedMembers = teamMembers
    ?.sort((a, b) => a?.permission - b?.permission)
    .sort((a, b) => +b?.isVerified - +a?.isVerified);

  const { isLoading } = useFetch({
    url: '/api/admin/users',
    onSuccess: (data) => setTeam(data?.users || []),
    onFailure: (err) => {
      console.log(err);
      toast.error(t('navigation.toast.fetchUsersFailed'));
    },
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
      {hasPermission(UserPermissionBits.MANAGE_INVITES) ? (
        <div className="settings-create-action settings-create-action-centered">
          <Button
            variant="flat"
            color="primary"
            onClick={() =>
              openModal(<CreateInviteModal closeModal={closeModal} />)
            }
          >
            {t('navigation.admin.title')}
          </Button>
        </div>
      ) : null}

      <MembersTable members={sortedMembers} />
    </div>
  );
};

ManageTeam.displayName = 'ManageTeam';

export default observer(ManageTeam);
