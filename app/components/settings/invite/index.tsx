// import dependencies
import dayjs from 'dayjs';
import { toast } from 'react-toastify';
import { FaPause, FaPlay } from 'react-icons/fa';
import { observer } from 'mobx-react-lite';
import { MdGroupAdd } from 'react-icons/md';
import { FaTrashCan } from 'react-icons/fa6';
import { Button, Tooltip } from '@lunalytics/ui';
import { useTranslation } from 'react-i18next';
import LocalizedDayjs from 'dayjs/plugin/localizedFormat';
dayjs.extend(LocalizedDayjs);

// import local files
import useFetch from '../../../hooks/useFetch';
import useClipboard from '../../../hooks/useClipboard';
import useInvitesContext from '../../../context/invites';
import useCurrentUrl from '../../../hooks/useCurrentUrl';
import CreateInviteModal from '../../modal/settings/invite';
import { createPostRequest } from '../../../services/axios';
import useModalContext from '../../../context/modal';

const ManageInvites = () => {
  const { t } = useTranslation();
  const { allInvites, setInvites, removeInvite, pauseInvite } =
    useInvitesContext();
  const { openModal, closeModal } = useModalContext();
  const clipboard = useClipboard();
  const currentUrl = useCurrentUrl();

  useFetch({
    url: '/api/invites/all',
    onSuccess: (data) => {
      setInvites(data?.invites || []);
    },
    onFailure: () => toast.error(t('settings.toast.fetchInvitesFailed')),
  });

  const handleDelete = async (id: string) => {
    try {
      await createPostRequest('/api/invites/delete', { id });
      removeInvite(id);
      toast.success(t('settings.toast.inviteDeleted'));
    } catch (error) {
      console.log(error);
      toast.error(t('settings.toast.inviteDeleteFailed'));
    }
  };

  const handlePause = async (id: string, paused: boolean) => {
    try {
      await createPostRequest('/api/invites/pause', { id, paused: !paused });
      pauseInvite(id, !paused);
      toast.success(t('settings.toast.invitePaused'));
    } catch (error) {
      console.log(error);
      toast.error(t('settings.toast.invitePauseFailed'));
    }
  };

  return (
    <div
      className="settings-account-container settings-account-scroll"
      id="invite"
    >
      {/* <div className="sat-header">
        <div style={{ flex: 1 }}>
          <div className="settings-subtitle" style={{ margin: '0px' }}>
            Invites
          </div>
          <div className="sat-subheader">
            Invites codes can be used to invite users to Lunalytics.
          </div>
        </div>
        <div className="sat-create-btn">
          <Button
            variant="flat"
            color="primary"
            onClick={() =>
              openModal(<CreateInviteModal closeModal={closeModal} />)
            }
          >
            Create Invite
          </Button>
        </div>
      </div> */}

      <div className="settings-create-action">
        <Button
          id="settings-invite-create-button"
          variant="flat"
          color="primary"
          onClick={() =>
            openModal(<CreateInviteModal closeModal={closeModal} />)
          }
        >
          {t('settings.invite.createInvite')}
        </Button>
      </div>

      {!allInvites?.length ? (
        <div className="content-empty">
          <div className="content-empty-icon">
            <MdGroupAdd className="settings-empty-icon" />
          </div>
          <div className="content-empty-text">
            {t('settings.invite.noInvites')}
          </div>
        </div>
      ) : (
        <>
          <div className="settings-manage-invites-header">
            <div>{t('settings.invite.inviteCode')}</div>
            <div>{t('settings.invite.uses')}</div>
            <div>{t('settings.invite.expires')}</div>
          </div>

          {allInvites.map((invite) => (
            <div
              id={`settings-invite-item-${invite.token}`}
              className="settings-manage-invites-item"
              key={invite.token}
            >
              <Tooltip text={t('settings.invite.copyInviteCode')}>
                <div
                  id={`settings-invite-item-copy-${invite.token}`}
                  className="settings-invites-item-title"
                  onClick={() =>
                    clipboard(
                      `${currentUrl}/workspace/join?inviteCode=${invite.token}`,
                      t('settings.invite.inviteCodeCopied')
                    )
                  }
                >
                  {invite.token}
                </div>
              </Tooltip>
              <div className="settings-invites-item-subtitle">
                {invite.limit ? `${invite.uses}/${invite.limit}` : invite.uses}
              </div>
              <div className="settings-invites-item-subtitle">
                {invite.expiresAt
                  ? dayjs(invite.expiresAt).format('lll')
                  : t('common.never')}
              </div>
              <div className="settings-invites-buttons-container">
                <div
                  id={`settings-invite-item-toggle-pause-${invite.token}`}
                  className="settings-invites-button"
                  onClick={() => handlePause(invite.token, invite.paused)}
                >
                  {invite.paused ? <FaPlay size={18} /> : <FaPause size={18} />}
                </div>
                <div
                  id={`settings-invite-item-delete-${invite.token}`}
                  className="settings-invites-button"
                  onClick={() => handleDelete(invite.token)}
                >
                  <FaTrashCan size={18} />
                </div>
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  );
};

ManageInvites.displayName = 'ManageInvites';

export default observer(ManageInvites);
