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

const components = [
  {
    name: 'Header',
    icon: <TbLayoutNavbarInactive />,
    type: 'header',
  },
  {
    name: 'Status',
    icon: <PiBroadcast />,
    type: 'status',
  },
  {
    name: 'Incidents',
    icon: <IoWarning />,
    type: 'incidents',
  },
  {
    name: 'Uptime',
    icon: <FaSignal />,
    type: 'uptime',
  },
  {
    name: 'Metrics',
    icon: <BsGraphUp />,
    type: 'metrics',
  },
  {
    name: 'History',
    icon: <MdHistory />,
    type: 'history',
  },
  {
    name: 'Custom HTML',
    icon: <FaHtml5 />,
    type: 'customHTML',
  },
  {
    name: 'Custom CSS',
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
  const [activeComponent, setActiveComponent] = useState<string | null>(null);

  return (
    <Modal
      title="Add New Component"
      actions={
        <>
          <Button color="red" variant="flat" onClick={closeModal}>
            Close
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
            Add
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
              <div className="scma-item-name">{component.name}</div>
            </div>
          );
        })}
      </div>
    </Modal>
  );
};

StatusConfigureAddModal.displayName = 'StatusConfigureAddModal';

export default StatusConfigureAddModal;
