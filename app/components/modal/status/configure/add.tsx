import './add.scss';

// import dependencies
import { useState } from 'react';
import classNames from 'classnames';
import { MdHistory } from 'react-icons/md';
import { BsGraphUp } from 'react-icons/bs';
import { IoWarning } from 'react-icons/io5';
import { PiBroadcast } from 'react-icons/pi';
import { TbLayoutNavbarInactive } from 'react-icons/tb';
import { FaSignal, FaHtml5, FaCss3Alt } from 'react-icons/fa';
import { Button, Modal } from '@lunalytics/ui';
import { useTranslation } from 'react-i18next';

const components = [
  {
    name: 'status.components.header',
    icon: <TbLayoutNavbarInactive />,
    type: 'header',
  },
  {
    name: 'common.status',
    icon: <PiBroadcast />,
    type: 'status',
  },
  {
    name: 'common.incidents',
    icon: <IoWarning />,
    type: 'incidents',
  },
  {
    name: 'common.uptime',
    icon: <FaSignal />,
    type: 'uptime',
  },
  {
    name: 'status.components.metrics',
    icon: <BsGraphUp />,
    type: 'metrics',
  },
  {
    name: 'status.components.history',
    icon: <MdHistory />,
    type: 'history',
  },
  {
    name: 'status.components.customHTML',
    icon: <FaHtml5 />,
    type: 'customHTML',
  },
  {
    name: 'status.components.customCSS',
    icon: <FaCss3Alt />,
    type: 'customCSS',
  },
];

const StatusConfigureAddModal = ({
  closeModal,
  createComponent,
}: {
  closeModal: () => void;
  createComponent: (type: string) => void;
}) => {
  const { t } = useTranslation();
  const [activeComponent, setActiveComponent] = useState<string | null>(null);

  return (
    <Modal
      title={t('status.addNewComponent')}
      actions={
        <>
          <Button color="red" variant="flat" onClick={closeModal}>
            {t('common.close')}
          </Button>
          <Button
            variant="flat"
            color="green"
            id="monitor-create-button"
            onClick={() => {
              if (!activeComponent) return;

              createComponent(activeComponent);
              closeModal();
            }}
          >
            {t('common.add')}
          </Button>
        </>
      }
      size="xs"
    >
      <div className="scma-container">
        {components.map((component) => {
          const classes = classNames('scma-item', {
            active: component.type === activeComponent,
          });

          return (
            <div
              key={component.name}
              className={classes}
              onClick={() => {
                setActiveComponent(component.type);
              }}
            >
              <div className="scma-item-icon">{component.icon}</div>
              <div className="scma-item-name">{t(component.name)}</div>
            </div>
          );
        })}
      </div>
    </Modal>
  );
};

StatusConfigureAddModal.displayName = 'StatusConfigureAddModal';

export default StatusConfigureAddModal;
