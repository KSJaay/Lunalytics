import '../styles.scss';

// import dependencies
import { useState } from 'react';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import { Button, Input, Modal } from '@lunalytics/ui';

// import local files
import SwitchWithText from '../../../ui/switch';
import useTokensContext from '../../../../context/tokens';
import { createPostRequest } from '../../../../services/axios';
import TokenValidator from '../../../../../shared/validators/token';
import { MemberPermissionBits } from '../../../../../shared/permissions/bitFlags';
import { memberPermissionsWithDescription } from '../../../../constant/permissions';

interface SettingsApiConfigureModalProps {
  closeModal: () => void;
  tokenId?: string;
  tokenName?: string;
  tokenPermissions?: number;
  isEdit?: boolean;
}

const SettingsApiConfigureModal = ({
  closeModal,
  tokenId = '',
  tokenName = '',
  tokenPermissions = 0,
  isEdit = false,
}: SettingsApiConfigureModalProps) => {
  const { t } = useTranslation();
  const { addToken, updateTokenPermission } = useTokensContext();

  const [name, setName] = useState(tokenName);
  const [perms, setPermission] = useState(tokenPermissions);

  const changePermission = (isChecked: boolean, permission: number) => {
    if (isChecked) {
      setPermission(perms | permission);
    } else {
      setPermission(perms & ~permission);
    }
  };

  const handleEditOrCreateToken = async () => {
    try {
      const path = isEdit ? '/api/tokens/update' : '/api/tokens/create';

      const isInvalid = TokenValidator({
        name,
        token: tokenId,
        permission: perms,
        isEdit,
      });

      if (isInvalid.isValidationError) {
        return toast.error(t(isInvalid.message));
      }

      const response = await createPostRequest(path, {
        name,
        token: tokenId,
        permission: perms,
      });

      const data = response?.data || {};

      if (isEdit) {
        updateTokenPermission(data.token, data.permission, data.name);
      } else {
        addToken(data);
      }

      const message = isEdit
        ? t('settings.modal.api.updated')
        : t('settings.modal.api.created');

      toast.success(message);

      closeModal();
    } catch (error: any) {
      if (error.response?.status === 401) {
        closeModal();
        return;
      }

      toast.error(
        isEdit
          ? t('settings.modal.api.editError')
          : t('settings.modal.api.createError')
      );
      closeModal();
    }
  };

  return (
    <Modal
      title={
        isEdit
          ? t('settings.modal.api.updateTitle')
          : t('settings.modal.api.createTitle')
      }
      actions={
        <>
          <Button
            color="red"
            variant="flat"
            id="manage-close-button"
            onClick={closeModal}
          >
            {t('common.close')}
          </Button>
          <Button
            color="green"
            variant="flat"
            id="manage-create-button"
            onClick={handleEditOrCreateToken}
          >
            {isEdit ? t('common.update') : t('common.create')}
          </Button>
        </>
      }
      onClose={closeModal}
      size="md"
    >
      <div className="settings-modal-permissions">
        <Input
          title={t('settings.modal.api.tokenName')}
          id="name"
          type="text"
          placeholder="Lunalytics"
          onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
            setName(event.target.value)
          }
          value={name}
          subtitle={t('settings.modal.api.tokenNameSubtitle')}
        />

        <div>
          <div className="input-label">
            {t('settings.modal.api.tokenPermissions')}
          </div>
          <div className="input-short-description">
            {t('settings.modal.api.tokenPermissionsDescription')}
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
                    type: t('common.tokens'),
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

SettingsApiConfigureModal.displayName = 'SettingsApiConfigureModal';

export default SettingsApiConfigureModal;
