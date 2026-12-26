import '../styles.scss';

// import dependencies
import { useState } from 'react';
import { toast } from 'react-toastify';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';
import { Button, Modal } from '@lunalytics/ui';

// import local files
import SwitchWithText from '../../../ui/switch';
import useTeamContext from '../../../../context/team';
import { createPostRequest } from '../../../../services/axios';
import { MemberPermissionBits } from '../../../../../shared/permissions/bitFlags';
import { permissionsWithDescription } from '../../../../constant/permissions';
import useUserContext from '../../../../context/user';
import type { ConstantPermissionsProp } from '../../../../../shared/types/constant';

const MemberPermissionsModal = ({
  member,
  onClose,
  onSuccess,
  permissions = permissionsWithDescription,
  canAssignAdministrator = true,
  exclusiveAdministrator = false,
}: {
  member: any;
  onClose: () => void;
  onSuccess?: (permission: number) => void;
  permissions?: ConstantPermissionsProp[];
  canAssignAdministrator?: boolean;
  exclusiveAdministrator?: boolean;
}) => {
  const { t } = useTranslation();
  const [perms, setPermission] = useState(member?.permission);
  const { updateUserPermission } = useTeamContext();
  const { hasPermission } = useUserContext();

  const handleConfirm = async () => {
    try {
      await createPostRequest(`/api/user/permission/update`, {
        email: member.email,
        permission: perms,
      });

      if (onSuccess) onSuccess(perms);
      else updateUserPermission(member.email, perms);

      toast.success(t('settings.modal.manage.permissions.success'));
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
    if (
      exclusiveAdministrator &&
      permission === MemberPermissionBits.ADMINISTRATOR
    ) {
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
            {t('settings.modal.userPermissions')}
          </div>
          <div className="input-short-description">
            {t('settings.modal.manage.permissions.description')}
          </div>
          <div className="settings-modal-permissions-list">
            {permissions.map((permission) => (
              <div
                key={permission.title}
                className="settings-modal-permissions-item"
              >
                <SwitchWithText
                  key={permission.title}
                  label={t(permission.title)}
                  shortDescription={t(permission.description)}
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
                    (permission.permission === MemberPermissionBits.ADMINISTRATOR &&
                      !canAssignAdministrator) ||
                    (exclusiveAdministrator &&
                      permission.permission !== MemberPermissionBits.ADMINISTRATOR &&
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
