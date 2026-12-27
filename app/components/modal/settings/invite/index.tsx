import '../styles.scss';

// import dependencies
import { useState } from 'react';
import { toast } from 'react-toastify';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';
import { Button, Modal } from '@lunalytics/ui';

// import local files
import CreateInviteExpiry from './expiry';
import CreateInviteMaxUses from './maxUses';
import SwitchWithText from '../../../ui/switch';
import useClipboard from '../../../../hooks/useClipboard';
import useInvitesContext from '../../../../context/invites';
import useCurrentUrl from '../../../../hooks/useCurrentUrl';
import { createPostRequest } from '../../../../services/axios';
import { MemberPermissionBits } from '../../../../../shared/permissions/bitFlags';
import { memberPermissionsWithDescription } from '../../../../constant/permissions';

const CreateInviteModal = ({ closeModal }: { closeModal: () => void }) => {
  const { t } = useTranslation();
  const [perms, setPermission] = useState<number>(0);
  const [maxUses, setMaxUses] = useState<number | null>(null);
  const [expiryId, setExpiryId] = useState<string | null>(null);
  const { addInvite } = useInvitesContext();
  const clipboard = useClipboard();
  const currentUrl = useCurrentUrl();

  const changePermission = (isChecked: boolean, permission: number) => {
    if (isChecked) {
      setPermission(perms | permission);
    } else {
      setPermission(perms & ~permission);
    }
  };

  const handleCreate = async () => {
    try {
      const response = await createPostRequest('/api/invites/create', {
        expiry: expiryId,
        limit: maxUses,
        permission: perms,
      });

      const invite = response?.data?.invite;

      if (invite?.token) {
        await clipboard(
          `${currentUrl}/workspace/join?inviteCode=${invite.token}`,
          t('settings.modal.invite.copied')
        );
      } else {
        toast.success(t('settings.modal.invite.created'));
      }

      addInvite(invite);
      closeModal();
    } catch (error: any) {
      if (error.response?.status === 400) {
        return toast.error(t(error.response.data.message));
      }

      toast.error(t('settings.modal.invite.createError'));
    }
  };

  return (
    <Modal
      title={t('settings.modal.invite.title')}
      actions={
        <>
          <Button color="red" variant="flat" onClick={closeModal}>
            {t('common.cancel')}
          </Button>
          <Button color="green" variant="flat" onClick={handleCreate}>
            {t('common.create')}
          </Button>
        </>
      }
      onClose={closeModal}
      size="md"
    >
      <div className="settings-modal-permissions">
        <CreateInviteMaxUses setMaxUses={setMaxUses} maxUses={maxUses} />
        <CreateInviteExpiry expiryId={expiryId} setExpiryId={setExpiryId} />

        <div>
          <div className="input-label">
            {t('settings.modal.userPermissions')}
          </div>
          <div className="input-short-description">
            {t('settings.modal.invite.permissionsDescription')}
          </div>
          <div className="settings-invite-permissions-container">
            {memberPermissionsWithDescription.map((permission) => (
              <div key={permission.title}>
                <SwitchWithText
                  key={permission.title}
                  label={t(permission.title)}
                  shortDescription={t(permission.description, {
                    type: t('common.members'),
                  })}
                  onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                    changePermission(
                      event.target.checked,
                      permission.permission
                    )
                  }
                  checked={
                    perms & permission.permission ||
                    perms === MemberPermissionBits.ADMINISTRATOR ||
                    perms & MemberPermissionBits.ADMINISTRATOR
                  }
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
};

CreateInviteModal.displayName = 'CreateInviteModal';

export default observer(CreateInviteModal);
