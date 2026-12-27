import '../styles.scss';

// import dependencies
import { useState } from 'react';
import { toast } from 'react-toastify';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';
import { Button, Modal } from '@lunalytics/ui';

// import local files
import SwitchWithText from '../../../ui/switch';
import { createPostRequest } from '../../../../services/axios';
import { MemberPermissionBits } from '../../../../../shared/permissions/bitFlags';
import { memberPermissionsWithDescription } from '../../../../constant/permissions';
import useUserContext from '../../../../context/user';
import useWorkspaceMembersContext from '../../../../context/workspace/members';

const MemberPermissionsModal = ({
  member,
  onClose,
}: {
  member: any;
  onClose: () => void;
}) => {
  const { t } = useTranslation();
  const [perms, setPermission] = useState(member?.permission);
  const { updateMemberPermission } = useWorkspaceMembersContext();
  const { hasPermission } = useUserContext();

  const handleConfirm = async () => {
    try {
      await createPostRequest(`/api/user/permission/update`, {
        email: member.email,
        permission: perms,
      });

      updateMemberPermission(member.email, perms);

      toast.success(t('navigation.admin.modal.permissions.success'));
      onClose();
    } catch (error: any) {
      if (error.response?.status === 400) {
        if (error.response.data.message) {
          return toast.error(t(error.response.data.message));
        }

        return toast.error(t('settings.modal.manage.permissions.notAllowed'));
      }

      return toast.error(t('common.error.somethingWentWrong'));
    }
  };

  const changePermission = (isChecked: boolean, permission: number) => {
    if (permission === MemberPermissionBits.ADMINISTRATOR) {
      setPermission(
        isChecked
          ? MemberPermissionBits.ADMINISTRATOR
          : perms & ~MemberPermissionBits.ADMINISTRATOR
      );
      return;
    }

    if (isChecked) {
      setPermission(perms | permission);
    } else {
      setPermission(perms & ~permission);
    }
  };

  return (
    <Modal
      title={t('settings.modal.manage.permissions.title')}
      actions={
        <>
          <Button color="red" variant="flat" onClick={onClose}>
            {t('common.cancel')}
          </Button>
          <Button color="green" variant="flat" onClick={handleConfirm}>
            {t('common.confirm')}
          </Button>
        </>
      }
      onClose={onClose}
      size="md"
    >
      <div className="settings-modal-permissions">
        <div>
          <div className="input-label">
            {t('navigation.admin.modal.memberPermissions')}
          </div>
          <div className="input-short-description">
            {t('navigation.admin.modal.permissions.description')}
          </div>
          <div className="settings-modal-permissions-list">
            {memberPermissionsWithDescription.map((permission) => (
              <div
                key={permission.title}
                className="settings-modal-permissions-item"
              >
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
                  disabled={
                    !hasPermission(permission.permission) ||
                    permission.permission ===
                      MemberPermissionBits.ADMINISTRATOR ||
                    (permission.permission !==
                      MemberPermissionBits.ADMINISTRATOR &&
                      !!(perms & MemberPermissionBits.ADMINISTRATOR))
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

MemberPermissionsModal.displayName = 'MemberPermissionsModal';

export default observer(MemberPermissionsModal);
