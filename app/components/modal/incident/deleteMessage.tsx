// import dependencies
import { toast } from 'react-toastify';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';
import { Button, Modal } from '@lunalytics/ui';

// import local files
import { createPostRequest } from '../../../services/axios';
import useIncidentContext from '../../../context/incidents';
import useModalContext from '../../../context/modal';

const IncidentDeleteMessageModal = ({
  incidentId,
  incidentPosition,
}: {
  incidentId: string;
  incidentPosition: number;
}) => {
  const { closeModal } = useModalContext();
  const { t } = useTranslation();
  const { addIncident } = useIncidentContext();

  const deleteIncidentMessage = async () => {
    try {
      const query = await createPostRequest('/api/incident/messages/delete', {
        incidentId,
        position: incidentPosition,
      });

      addIncident(query.data);
      closeModal();
      toast.success(t('incident.toast.messageDeleted'));
    } catch (error: any) {
      if (error?.response?.data?.message) {
        return toast.error(t(error.response.data.message));
      }

      toast.error(t('common.error.somethingWentWrong'));
    }
  };

  return (
    <Modal
      title={t('incident.deleteMessageModal.title')}
      actions={
        <>
          <Button color="red" variant="flat" onClick={closeModal}>
            {t('common.cancel')}
          </Button>
          <Button color="green" variant="flat" onClick={deleteIncidentMessage}>
            {t('common.confirm')}
          </Button>
        </>
      }
      size="xs"
    >
      <div>
        {t('incident.deleteMessageModal.description')} <br />{' '}
        {t('common.irreversibleAction')}
      </div>
    </Modal>
  );
};

export default observer(IncidentDeleteMessageModal);
