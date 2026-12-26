// import dependencies
import { toast } from 'react-toastify';
import { Button, Modal, Textarea } from '@lunalytics/ui';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';

// import local files
import Tabs from '../../ui/tabs';
import IncidentMonitors from '../../incident/monitors';
import useIncidentMessage, {
  useIncidentStatusTabs,
} from '../../../hooks/useIncidentMessage';
import useIncidentContext from '../../../context/incidents';
import useModalContext from '../../../context/modal';

const IncidentAddUpdateModal = ({ incidentId }: { incidentId: string }) => {
  const { closeModal } = useModalContext();
  const { t } = useTranslation();
  const { getIncidentById, addIncident } = useIncidentContext();

  const incident = getIncidentById(incidentId);

  const { values, dispatch, handleSubmit } = useIncidentMessage(
    {
      monitorIds: incident?.monitorIds || [],
      status: incident?.status || 'Investigating',
      message: '',
    },
    incidentId
  );

  const statusTabs = useIncidentStatusTabs(values.status, (value) =>
    dispatch({ key: 'status', value })
  );

  const handleSelectedMonitor = async (monitorId: string) => {
    const monitorIds = values.monitorIds;

    if (monitorIds.includes(monitorId)) {
      dispatch({
        key: 'monitorIds',
        value: monitorIds.filter((id: string) => id !== monitorId),
      });
    } else {
      dispatch({ key: 'monitorIds', value: [...monitorIds, monitorId] });
    }
  };

  const updateIncidentStatus = async () => {
    try {
      const data = await handleSubmit();

      addIncident(data);
      closeModal();
    } catch (error: any) {
      console.log(error);
      toast.error(t(error?.message ?? ''));
    }
  };

  if (!incident) return null;

  return (
    <Modal
      size="lg"
      title={t('incident.addAnUpdate')}
      actions={
        <>
          <Button
            id="incident-addupdate-modal-cancel-button"
            onClick={closeModal}
            color="red"
            variant="flat"
          >
            {t('common.cancel')}
          </Button>
          <Button
            id="incident-addupdate-modal-add-button"
            color="green"
            variant="flat"
            onClick={updateIncidentStatus}
          >
            {t('incident.addUpdate')}
          </Button>
        </>
      }
      onClose={closeModal}
    >
      <IncidentMonitors
        values={{ monitorIds: values?.monitorIds }}
        handleSelectedMonitor={handleSelectedMonitor}
      />

      <Textarea
        label={t('common.message')}
        id="incident-message"
        disableResize
        rows={5}
        value={values.message || ''}
        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
          dispatch({ key: 'message', value: e.target.value })
        }
        shortDescription={t('incident.messageDescription')}
      />

      <Tabs
        id="incident-status-update"
        label={t('incident.statusLabel')}
        shortDescription={t('incident.statusDescription')}
        options={statusTabs.options}
        onChange={statusTabs.onChange}
        activeOption={statusTabs.activeOption}
      />
    </Modal>
  );
};

export default observer(IncidentAddUpdateModal);
