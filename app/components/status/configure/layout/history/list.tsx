import './styles.scss';

// import dependencies
import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import type { ContextStatusIncidentProps } from '../../../../../../shared/types/context/status';

dayjs.extend(localizedFormat);

type HistoryIncident = ContextStatusIncidentProps;
type HistoryDay = HistoryIncident[] | { createdAt: number };

const StatusConfigureLayoutHistoryList = ({
  incidents = [],
  size,
  ...props
}: {
  incidents?: HistoryIncident[];
  size: number;
} & React.HTMLAttributes<HTMLDivElement>) => {
  const { t } = useTranslation();
  const incidentsList: HistoryDay[] = [];

  for (let i = 0; i < size; i++) {
    const today = new Date().setHours(0, 0, 0, 0);
    const ms = today - 86400000 * i;

    const exists = incidents.filter((incident) => {
      const createdAt = new Date(incident.created_at).getTime();
      return createdAt >= ms && createdAt < ms + 86400000;
    });

    if (!exists.length) {
      incidentsList.push({ createdAt: ms });
    } else {
      incidentsList.push(exists);
    }
  }

  return (
    <div className="sclh-container" {...props}>
      <div className="sclh-title">
        {t('status.configure.layout.history.pastIncidents')}
      </div>

      {incidentsList.map((incident, index) => {
        if (Array.isArray(incident)) {
          if (!incident.length) {
            return null;
          }

          return (
            <div key={index}>
              <div className="sclh-date">
                {dayjs(incident[0].created_at).format('MMM DD, YYYY')}
              </div>
              {incident.map((item) => {
                return (
                  <div className="sclhi-container" key={item.incidentId}>
                    <div className="sclhi-title">{item.title}</div>
                    {item.messages
                      .map((message, index) => {
                        return (
                          <div key={index} className="sclhi-text-container">
                            <div className="sclhi-text">
                              <span className="sclhi-subtitle">
                                {message.status}
                              </span>{' '}
                              - {message.message}
                            </div>
                            <div className="sclhi-date">
                              {dayjs(message.created_at).format('lll')}
                            </div>
                          </div>
                        );
                      })
                      .reverse()}
                  </div>
                );
              })}
            </div>
          );
        }

        return (
          <div key={index}>
            <div className="sclh-date">
              {dayjs(incident.createdAt).format('MMM DD, YYYY')}
            </div>
            <div className="sclh-subtitle">
              {t('status.configure.layout.history.noIncidents')}
            </div>
          </div>
        );
      })}
    </div>
  );
};

StatusConfigureLayoutHistoryList.displayName =
  'StatusConfigureLayoutHistoryList';

export default StatusConfigureLayoutHistoryList;
