// import type definitions
import type { MonitorProps } from '../../shared/types/monitor';

// import node modules
import { useMemo } from 'react';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import { MdEdit } from 'react-icons/md';
import { FaTrashCan } from 'react-icons/fa6';
import { FaClone, FaPause, FaPlay } from 'react-icons/fa';

// import local files
import MonitorModal from '../components/modal/monitor/delete';
import { createGetRequest, createPostRequest } from '../services/axios';
import MonitorConfigureModal from '../components/modal/monitor/configure';

const useMonitorOptions = (
  Container: React.ComponentType<any>,
  monitor: MonitorProps | undefined,
  addMonitor: (monitor: MonitorProps) => void,
  editMonitor: (monitor: MonitorProps) => void,
  removeMonitor: (monitorId: string) => void,
  closeModal: () => void,
  openModal: (content: React.ReactNode, isFullScreen?: boolean) => void
) => {
  const { t } = useTranslation();

  const handleConfirm = async () => {
    try {
      if (!monitor) return;

      await createGetRequest('/api/monitor/delete', {
        monitorId: monitor.monitorId,
      });

      removeMonitor(monitor.monitorId);

      toast.success(t('monitor.toast.deleted'));

      closeModal();
    } catch (error) {
      closeModal();
      console.log(error);
      toast.error(t('monitor.toast.deleteError'));
    }
  };

  const handlePause = async () => {
    try {
      if (!monitor) return;

      await createPostRequest('/api/monitor/pause', {
        monitorId: monitor.monitorId,
        workspaceId: monitor.workspaceId,
        pause: !monitor.paused,
      });

      editMonitor({ ...monitor, paused: !monitor.paused });

      toast.success(
        monitor.paused
          ? t('monitor.toast.resumed')
          : t('monitor.toast.paused')
      );
    } catch (error) {
      console.log(error);
      toast.error(t('monitor.toast.pauseError'));
    }
  };

  const handleClone = () => {
    openModal(
      <MonitorConfigureModal
        monitor={monitor}
        closeModal={closeModal}
        handleMonitorSubmit={addMonitor}
      />,
      false
    );
  };

  const handleEdit = () => {
    openModal(
      <MonitorConfigureModal
        monitor={monitor}
        closeModal={closeModal}
        handleMonitorSubmit={editMonitor}
        isEdit
      />,
      false
    );
  };

  const handleDelete = () => {
    openModal(
      <MonitorModal
        name={monitor?.name}
        handleConfirm={handleConfirm}
        handleClose={closeModal}
      />
    );
  };

  const options = useMemo(() => {
    return [
      {
        id: 'monitor-clone-button',
        text: (
          <Container
            text={t('monitor.options.clone')}
            icon={FaClone}
            onClick={handleClone}
            key="monitor-clone-button"
            id="monitor-clone-button"
          />
        ),
        type: 'item',
      },
      {
        id: 'monitor-edit-button',
        text: (
          <Container
            text={t('common.edit')}
            icon={MdEdit}
            onClick={handleEdit}
            key="monitor-edit-button"
            id="monitor-edit-button"
          />
        ),
        type: 'item',
      },
      {
        id: 'monitor-delete-button',
        text: (
          <Container
            text={t('common.delete')}
            icon={FaTrashCan}
            onClick={handleDelete}
            key="monitor-delete-button"
            id="monitor-delete-button"
          />
        ),
        type: 'item',
      },
      {
        id: 'monitor-pause-button',
        text: (
          <Container
            text={
              monitor?.paused
                ? t('monitor.options.resume')
                : t('monitor.options.pause')
            }
            icon={monitor?.paused ? FaPlay : FaPause}
            onClick={handlePause}
            key="monitor-pause-button"
            id="monitor-pause-button"
          />
        ),
        type: 'item',
      },
    ];
  }, [JSON.stringify(monitor), t]);

  return { options };
};

export default useMonitorOptions;

// More options for the future

// { id: 'separator-1', type: 'separator' },
// {
//   id: 'folder-move-options',
//   type: 'submenu',
//   text: <Container text="Move to folder" icon={MdFolder} />,
//   options: [
//     {
//       id: 'folder-move-to-folder-1',
//       text: <Container text="Folder 1" icon={MdFolder} />,
//       type: 'item',
//     },
//     {
//       id: 'folder-move-to-folder-2',
//       text: <Container text="Folder 2" icon={MdFolder} />,
//       type: 'item',
//     },
//     {
//       id: 'folder-move-to-folder-3',
//       text: <Container text="Folder 3" icon={MdFolder} />,
//       type: 'item',
//     },
//     { id: 'separator-1', type: 'separator' },
//     {
//       id: 'folder-create-new-folder',
//       text: <Container text="Create Folder" icon={MdFolder} />,
//       type: 'item',
//     },
//   ],
// },
// { id: 'separator-2', type: 'separator' },
// {
//   id: 'delete-folder',
//   text: <Container text="Delete Folder" icon={MdFolderDelete} />,
//   type: 'item',
// },
// {
//   id: 'reorganise-monitors',
//   text: <Container text="Reorganise Monitors" icon={MdSort} />,
//   type: 'item',
// },
