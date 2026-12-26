// import dependencies
import { useState } from 'react';
import { Tooltip } from '@lunalytics/ui';
import { MdEdit } from 'react-icons/md';
import { IoCopy } from 'react-icons/io5';
import { observer } from 'mobx-react-lite';
import { FaTrashCan } from 'react-icons/fa6';
import { IoMdEye, IoMdEyeOff } from 'react-icons/io';
import { useTranslation } from 'react-i18next';

// import local files
import useClipboard from '../../../hooks/useClipboard';
import SettingsApiCloseModal from '../../modal/settings/api/delete';
import SettingsApiConfigureModal from '../../modal/settings/api/createOrEdit';
import useModalContext from '../../../context/modal';

interface ManageApiTokenProps {
  tokenId: string;
  tokenName: string;
  tokenPermissions: number;
}

const ManageApiToken = ({
  tokenId,
  tokenName,
  tokenPermissions,
}: ManageApiTokenProps) => {
  const { t } = useTranslation();
  const { openModal, closeModal } = useModalContext();
  const [isHidden, setIsHidden] = useState(true);
  const clipboard = useClipboard();

  const copyTokenToClipboard = async () => {
    await clipboard(tokenId, t('settings.api.tokenCopied'));
  };

  return (
    <div className="sat-container">
      <div className="sat-title-container">
        <div className="title">{tokenName}</div>
        <div className="subtitle">
          {isHidden ? '• • • • • • • • • • • • • • • • • • • • •' : tokenId}
        </div>
      </div>
      <div></div>
      <div className="sat-buttons">
        <Tooltip
          text={
            isHidden ? t('settings.api.showToken') : t('settings.api.hideToken')
          }
        >
          <div className="button" onClick={() => setIsHidden(!isHidden)}>
            {isHidden ? <IoMdEye size={18} /> : <IoMdEyeOff size={18} />}
          </div>
        </Tooltip>
        <Tooltip text={t('settings.api.copyToken')}>
          <div className="button" onClick={copyTokenToClipboard}>
            <IoCopy size={18} />
          </div>
        </Tooltip>
        <Tooltip text={t('settings.api.editToken')}>
          <div
            className="button"
            onClick={() =>
              openModal(
                <SettingsApiConfigureModal
                  closeModal={closeModal}
                  tokenId={tokenId}
                  tokenName={tokenName}
                  tokenPermissions={tokenPermissions}
                  isEdit
                />
              )
            }
          >
            <MdEdit size={18} />
          </div>
        </Tooltip>
        <Tooltip text={t('settings.api.deleteToken')}>
          <div
            className="button"
            onClick={() =>
              openModal(
                <SettingsApiCloseModal
                  tokenId={tokenId}
                  tokenName={tokenName}
                />
              )
            }
          >
            <FaTrashCan size={18} />
          </div>
        </Tooltip>
      </div>
    </div>
  );
};

ManageApiToken.displayName = 'ManageApiToken';

export default observer(ManageApiToken);
