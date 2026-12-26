// import dependencies
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import { FaClock } from 'react-icons/fa';
import { FaCircleCheck } from 'react-icons/fa6';
import { IoWarning } from 'react-icons/io5';
import { RiIndeterminateCircleFill } from 'react-icons/ri';
import type { ContextIncidentProps } from '../../../shared/types/context/incident';

const incidentTypes = {
  Outage: <RiIndeterminateCircleFill size={24} color="var(--red-700)" />,
  Incident: <IoWarning size={24} color="var(--yellow-700)" />,
  Maintenance: <FaClock size={24} color="var(--blue-700)" />,
  Operational: <FaCircleCheck size={24} color="var(--green-700)" />,
};

interface NotificationsListProps {
  incidents: ContextIncidentProps[];
  selectedIncidentId?: string;
  setActiveIncident?: (incidentId: string) => void;
}

const NotificationsList = ({
  incidents = [],
  selectedIncidentId,
  setActiveIncident,
}: NotificationsListProps) => {
  const { t } = useTranslation();

  if (!incidents || incidents.length === 0) {
    return <div className="navigation-list-empty"></div>;
  }

  return (
    <div className="navigation-incident-items">
      {incidents.map((incident) => {
        const classes = classNames('item', {
          'item-active': selectedIncidentId === incident?.incidentId,
        });

        return (
          <div
            id={`incident-list-item-${incident.incidentId}`}
            className={classes}
            key={incident.incidentId}
            onClick={() => setActiveIncident?.(incident.incidentId)}
          >
            <div className="content">
              <div>{incident.title}</div>
              <span>
                {t(`incident.status.${incident.status?.toLowerCase()}`, {
                  defaultValue: incident.status,
                })}
              </span>
            </div>
            <div className="icon-container">
              {incidentTypes[incident.affect]}
            </div>
          </div>
        );
      })}
    </div>
  );
};

NotificationsList.displayName = 'NotificationsList';

export default NotificationsList;
