import './styles.scss';

// import dependencies
import dayjs from 'dayjs';
import classNames from 'classnames';
import { MdEdit } from 'react-icons/md';
import { FaTrashCan } from 'react-icons/fa6';
import { Trans, useTranslation } from 'react-i18next';

// import local files
import IncidentEditMessageModal from '../../modal/incident/editUpdate';
import IncidentDeleteMessageModal from '../../modal/incident/deleteMessage';
import useModalContext from '../../../context/modal';

interface IncidentIdMessageProps {
  incidentId: string;
  message?: string;
  status?: string;
  createdAt?: string | null;
  incidentPosition: number;
}

const IncidentIdMessage = ({
  incidentId,
  message = '',
  status = '',
  createdAt = null,
  incidentPosition,
}: IncidentIdMessageProps) => {
  const { openModal } = useModalContext();
  const { t } = useTranslation();

  const classes = classNames('iid-content', status);

  return (
    <div className={classes}>
      <div className="background">
        <div className="header">
          <div className="title">
            {status
              ? t(`incident.status.${status.toLowerCase()}`, {
                  defaultValue: status,
                })
              : null}
          </div>
        </div>
        <div
          className="icon"
          onClick={() =>
            openModal(
              <IncidentEditMessageModal
                incidentId={incidentId}
                incidentPosition={incidentPosition}
              />
            )
          }
        >
          <MdEdit />
        </div>
        <div
          className="icon"
          onClick={() =>
            openModal(
              <IncidentDeleteMessageModal
                incidentId={incidentId}
                incidentPosition={incidentPosition}
              />
            )
          }
        >
          <FaTrashCan />
        </div>
      </div>

      <div className="iid-description">{message}</div>

      <div className="iid-footer">
        <Trans
          i18nKey="incident.createdAt"
          values={{
            date: createdAt
              ? dayjs(new Date(createdAt)).format('MMMM DD, YYYY HH:mm A')
              : '',
          }}
          components={{ date: <span /> }}
        />
      </div>
    </div>
  );
};

export default IncidentIdMessage;
