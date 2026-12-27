import './add.scss';

// import dependencies
import { useState } from 'react';
import { observer } from 'mobx-react-lite';
import { Button, Modal } from '@lunalytics/ui';
import { useTranslation } from 'react-i18next';
import { TbLayoutFilled } from 'react-icons/tb';
import { FaCog, FaPalette, FaRegEye } from 'react-icons/fa';

// import local files
import useStatusContext from '../../../../context/status';
import StatusConfigureContent from '../../../status/content';
import useStatusPageContext from '../../../../context/status-page';
import handleCreateOrEditStatusPage from '../../../../handlers/status/configure/create';

const menuOptions = [
  { id: 'Appearance', label: 'status.tabs.appearance', Icon: FaPalette },
  { id: 'Settings', label: 'status.tabs.settings', Icon: FaCog },
  { id: 'Layout', label: 'status.tabs.layout', Icon: TbLayoutFilled },
  { id: 'Preview', label: 'status.tabs.preview', Icon: FaRegEye },
];

const StatusConfigurCreateModal = ({
  closeModal,
}: {
  closeModal: () => void;
}) => {
  const { t } = useTranslation();
  const [activePage, setActivePage] = useState('Appearance');
  const { addStatusPage } = useStatusContext();

  const { settings, layoutItems, resetFullStatusPage } =
    useStatusPageContext(true);

  const handleCreate = async () => {
    const hasUpdated = await handleCreateOrEditStatusPage(
      settings,
      layoutItems,
      addStatusPage,
      false
    );

    if (hasUpdated) {
      resetFullStatusPage();
      closeModal();
    }
  };

  return (
    <Modal
      title={t('status.addNewStatusPage')}
      actions={
        <>
          <Button color="red" variant="flat" onClick={closeModal}>
            {t('common.cancel')}
          </Button>
          <Button
            color="green"
            variant="flat"
            id="monitor-create-button"
            onClick={handleCreate}
          >
            {t('common.create')}
          </Button>
        </>
      }
      size="xl"
      height="xl"
    >
      <div className="smc-options">
        {menuOptions.map(({ id, label, Icon }) => {
          const isActive = activePage === id;

          return (
            <div
              key={id}
              className={`smc-options-item${isActive ? ' active' : ''}`}
              onClick={() => setActivePage(id)}
            >
              <div className="smc-options-item-icon">
                <Icon />
              </div>
              <div>{t(label)}</div>
            </div>
          );
        })}
      </div>
      <StatusConfigureContent
        currentTab={activePage}
        showActionBar={false}
        isModal={true}
      />
    </Modal>
  );
};

StatusConfigurCreateModal.displayName = 'StatusConfigurCreateModal';

export default observer(StatusConfigurCreateModal);
