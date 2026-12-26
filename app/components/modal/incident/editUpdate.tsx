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

const IncidentEditMessageModal = ({
  incidentId,
  incidentPosition,
}: {
  incidentId: string;
  incidentPosition: number;
}) => {
  const { closeModal } = useModalContext();
  const { t } = useTranslation();
  const { getIncidentById, addIncident } = useIncidentContext();

  const incident = getIncidentById(incidentId);
  const {
    monitorIds = [],
    status = 'Investigating',
    message = '',
  } = incident?.messages[incidentPosition] || {};

  const { values, dispatch, handleSubmit } = useIncidentMessage(
    { monitorIds, status, message },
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
      const data = await handleSubmit(incidentPosition);

      addIncident(data);

      closeModal();
    } catch (error: any) {
      console.log(error);
      toast.error(t(error.message));
    }
  };

  if (!incident) return null;

  return (
    <Modal
      title={t('incident.editUpdate')}
      actions={
        <>
          <Button color="red" variant="flat" onClick={closeModal}>
            {t('common.cancel')}
          </Button>
          <Button color="green" variant="flat" onClick={updateIncidentStatus}>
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
        id="incident-status-edit"
        label={t('incident.statusLabel')}
        shortDescription={t('incident.statusDescription')}
        options={statusTabs.options}
        onChange={statusTabs.onChange}
        activeOption={statusTabs.activeOption}
      />
    </Modal>
  );
};

export default observer(IncidentEditMessageModal);
