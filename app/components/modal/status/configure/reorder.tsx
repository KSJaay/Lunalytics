import './reorder.scss';

// import dependencies
import { createSwapy } from 'swapy';
import { useEffect, useRef } from 'react';
import { MdHistory } from 'react-icons/md';
import { BsGraphUp } from 'react-icons/bs';
import { IoWarning } from 'react-icons/io5';
import { Button, Modal } from '@lunalytics/ui';
import { useTranslation } from 'react-i18next';
import { PiBroadcast, PiDotsSixVerticalBold } from 'react-icons/pi';
import { FaSignal, FaHtml5, FaCss3Alt } from 'react-icons/fa';
import { TbLayoutNavbarInactive } from 'react-icons/tb';

const components = {
  header: {
    name: 'status.components.header',
    icon: <TbLayoutNavbarInactive />,
  },
  status: {
    name: 'common.status',
    icon: <PiBroadcast />,
  },
  incidents: {
    name: 'common.incidents',
    icon: <IoWarning />,
  },
  uptime: {
    name: 'common.uptime',
    icon: <FaSignal />,
  },
  metrics: {
    name: 'status.components.metrics',
    icon: <BsGraphUp />,
  },
  history: {
    name: 'status.components.history',
    icon: <MdHistory />,
  },
  customHTML: {
    name: 'status.components.customHTML',
    icon: <FaHtml5 />,
  },
  customCSS: {
    name: 'status.components.customCSS',
    icon: <FaCss3Alt />,
  },
};

interface StatusConfigureReorderModalProps {
  closeModal: () => void;
  layout: Array<any>;
  reorderBlocks: (newLayout: Array<any>) => void;
}

const StatusConfigureReorderModal = ({
  closeModal,
  layout,
  reorderBlocks,
}: StatusConfigureReorderModalProps) => {
  const { t } = useTranslation();
  const swapy = useRef<any>(null);
  const container = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (container.current) {
      swapy.current = createSwapy(container.current);
    }

    return () => {
      swapy.current?.destroy();
    };
  }, []);

  return (
    <Modal
      title={t('status.reorderBlocks')}
      actions={
        <>
          <Button color="red" variant="flat" onClick={closeModal}>
            {t('common.close')}
          </Button>
          <Button
            color="green"
            variant="flat"
            id="monitor-create-button"
            onClick={() => {
              reorderBlocks(
                swapy.current.slotItemMap().asArray.map((obj: any) => obj.item)
              );
              closeModal();
            }}
          >
            {t('common.update')}
          </Button>
        </>
      }
      onClose={closeModal}
      size="xs"
    >
      <div className="scmr-container" ref={container}>
        {layout.map(
          (block: {
            id: string;
            type:
              | 'header'
              | 'status'
              | 'incidents'
              | 'uptime'
              | 'metrics'
              | 'history'
              | 'customHTML'
              | 'customCSS';
          }) => (
            <div data-swapy-slot={block.id} key={block.id}>
              <div data-swapy-item={block.id} className="scmr-block">
                <div>
                  <PiDotsSixVerticalBold className="scmr-handle-icon" />
                </div>
                <div className="scmr-block-icon">
                  {components[block.type].icon}
                </div>
                <div>{t(components[block.type].name)}</div>
              </div>
            </div>
          )
        )}
      </div>
    </Modal>
  );
};

StatusConfigureReorderModal.displayName = 'StatusConfigureReorderModal';

export default StatusConfigureReorderModal;
