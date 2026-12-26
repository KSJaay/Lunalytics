// import dependencies
import { toast } from 'react-toastify';
import { Textarea, Input, Button, Modal } from '@lunalytics/ui';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';

// import local files
import Tabs from '../../ui/tabs';
import useModalContext from '../../../context/modal';
import IncidentMonitors from '../../incident/monitors';
import useIncidentContext from '../../../context/incidents';
import useIncidentForm from '../../../hooks/useIncidentForm';
import { useIncidentStatusTabs } from '../../../hooks/useIncidentMessage';

const IncidentCreateModal = () => {
  const { closeModal } = useModalContext();
  const { addIncident } = useIncidentContext();
  const { values, dispatch, handleSubmit } = useIncidentForm();
  const { t } = useTranslation();

  const handleSelectedMonitor = (monitorId: string) => {
    const monitors = values.monitorIds;

    if (monitors.includes(monitorId)) {
      dispatch({
        key: 'monitorIds',
        value: monitors.filter((id) => id !== monitorId),
      });
    } else {
      dispatch({ key: 'monitorIds', value: [...monitors, monitorId] });
    }
  };

  const handleChange = (key: string, value: any) => {
    dispatch({ key, value });
  };

  const statusTabs = useIncidentStatusTabs(values.status, (value) =>
    handleChange('status', value)
  );

  const submitForm = async () => {
    try {
      const incident = await handleSubmit();

      addIncident(incident);
      closeModal();
    } catch (error: any) {
      toast.error(t(error.message));
    }
  };

  return (
    <Modal
      size="xl"
      title={t('incident.createModal.title')}
      actions={
        <>
          <Button color="red" variant="flat" onClick={closeModal}>
            {t('common.cancel')}
          </Button>
          <Button color="green" variant="flat" onClick={submitForm}>
            {t('common.create')}
          </Button>
        </>
      }
      onClose={closeModal}
    >
      <Input
        title={t('incident.titleLabel')}
        id="incident-name"
        maxLength={100}
        value={values.title || ''}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          handleChange('title', e.target.value)
        }
        subtitle={t('incident.titleDescription')}
      />

      <IncidentMonitors
        values={values}
        handleSelectedMonitor={handleSelectedMonitor}
        handleChange={handleChange}
      />

      <Textarea
        label={t('common.message')}
        id="incident-message"
        disableResize
        rows={5}
        value={values.message || ''}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          handleChange('message', e.target.value)
        }
        shortDescription={t('incident.messageDescription')}
      />

      <Tabs
        id="incident-status-create"
        label={t('incident.statusLabel')}
        shortDescription={t('incident.statusDescription')}
        options={statusTabs.options}
        onChange={statusTabs.onChange}
        activeOption={statusTabs.activeOption}
      />
    </Modal>
  );
};

IncidentCreateModal.displayName = 'IncidentCreateModal';

export default observer(IncidentCreateModal);
