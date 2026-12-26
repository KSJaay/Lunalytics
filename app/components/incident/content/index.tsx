// import dependencies
import { useState } from 'react';
import { toast } from 'react-toastify';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';
import { Button, Input } from '@lunalytics/ui';

// import local files
import IncidentContentImpact from './impact';
import IncidentContentHeader from './header';
import IncidentContentMessages from './message';
import { createPostRequest } from '../../../services/axios';
import IncidentAddUpdateModal from '../../modal/incident/addUpdate';
import useIncidentContext from '../../../context/incidents';
import useModalContext from '../../../context/modal';

const IncidentContent = () => {
  const { openModal } = useModalContext();
  const { t } = useTranslation();

  const { addIncident, activeIncident: incident } = useIncidentContext();

  const [title, setTitle] = useState(incident?.title);

  const handleUpdate = async () => {
    try {
      if (!title || title === incident?.title) {
        return;
      }

      const updatedIncident = { ...incident, title: title };

      const response = await createPostRequest('/api/incident/update', {
        incident: updatedIncident,
      });

      addIncident(response.data);
      toast.success(t('incident.toast.titleUpdated'));
    } catch (error) {
      console.log(error);
      toast.error(t('common.error.somethingWentWrong'));
    }
  };

  return (
    <div className="icp-container">
      <IncidentContentHeader incident={incident} />

      <div className="icp-details">
        <Input
          title={t('common.title')}
          subtitle={t('incident.titleDescription')}
          value={title}
          maxLength={100}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setTitle(e.target.value?.trim())
          }
          onBlur={handleUpdate}
        />
        <IncidentContentImpact />
      </div>

      <IncidentContentMessages incidentId={incident?.incidentId || ''} />

      <Button
        fullWidth
        color="gray"
        variant="flat"
        onClick={() =>
          openModal(
            <IncidentAddUpdateModal incidentId={incident?.incidentId || ''} />
          )
        }
      >
        {t('incident.addAnUpdate')}
      </Button>
    </div>
  );
};

IncidentContent.displayName = 'IncidentContent';

export default observer(IncidentContent);
