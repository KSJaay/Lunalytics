import './avatar.scss';

// import dependencies
import { toast } from 'react-toastify';
import { Button } from '@lunalytics/ui';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';

// import local files
import useUserContext from '../../../context/user';
import useModalContext from '../../../context/modal';
import { createPostRequest } from '../../../services/axios';
import SettingsAccountAvatarModal from '../../modal/settings/account/avatar';

const userPermissionNames: Record<number, string> = {
  1: 'settings.account.roles.owner',
  2: 'settings.account.roles.admin',
  3: 'settings.account.roles.editor',
  4: 'settings.account.roles.guest',
};

const isImageUrl = (url: string) => {
  if (typeof url !== 'string') {
    return false;
  }
  return url.match(/^https?:\/\//gim) !== null;
};

const SettingsAccountAvatar = () => {
  const { t } = useTranslation();
  const { openModal, closeModal } = useModalContext();

  const {
    user: { avatar, displayName, permission },
    updateUsingKey,
  } = useUserContext();

  const roleKey = userPermissionNames[permission];

  const avatarUrl = isImageUrl(avatar) ? avatar : `/icons/${avatar}.png`;

  const userAvatar = avatar ? (
    <img src={avatarUrl} className="settings-account-avatar-image" />
  ) : (
    <div className="settings-account-avatar-image-default">
      {displayName?.charAt(0)}
    </div>
  );

  const handleAvatarChange = async (selectedAvatar: string | null) => {
    try {
      await createPostRequest('/api/user/update/avatar', {
        avatar: selectedAvatar,
      });

      updateUsingKey('avatar', selectedAvatar);

      toast.success(t('settings.toast.avatarUpdated'));
      closeModal();
    } catch (error) {
      console.log(error);
      toast.error(t('common.error.somethingWentWrong'));
    }
  };

  return (
    <div className="settings-account-avatar-container">
      {userAvatar}
      <div className="settings-account-avatar-info">
        <div className="settings-account-avatar-name">
          {displayName}
        </div>
        <div className="settings-account-avatar-role">
          {roleKey ? t(roleKey) : null}
        </div>
      </div>
      <div className="settings-account-avatar-button-container">
        <Button
          color="gray"
          variant="outline"
          onClick={() =>
            openModal(
              <SettingsAccountAvatarModal
                closeModal={closeModal}
                value={avatar}
                handleSubmit={handleAvatarChange}
              />
            )
          }
        >
          {t('settings.account.changeAvatar')}
        </Button>
        <Button
          color="gray"
          variant="outline"
          onClick={() => handleAvatarChange(null)}
        >
          {t('settings.account.deleteAvatar')}
        </Button>
      </div>
    </div>
  );
};

export default observer(SettingsAccountAvatar);
