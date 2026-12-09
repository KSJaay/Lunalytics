// import dependencies
import dayjs from 'dayjs';

interface IncidentMessage {
  message: string;
  created_at: number | string;
  status: string;
}

const StatusIncidentPretty = ({
  incidents = [],
  size,
  status,
  titleSize = 'XS',
  title,
}: {
  incidents?: IncidentMessage[];
  size: string;
  status: string;
  titleSize?: string;
  title: string;
}) => {
  const incidentsList = !incidents?.length ? [] : incidents;

  return (
    <div className={`sci-content ${status}`}>
      <div className={`sci-title ${size} title-${titleSize}`}>
        <div>{title}</div>
      </div>
      <div className="sci-list">
        {incidentsList
          .map((incident, index) => (
            <div key={index}>
              <div className={`scil-title ${incident.status}`}>
                {incident.status}
                <span className="scil-description"> - {incident.message}</span>
              </div>
              <div></div>
              <div className="scil-timestamp">
                {dayjs(incident.created_at).format('MMM DD YYYY, HH:mm')}
              </div>
            </div>
          ))
          .reverse()}
      </div>
    </div>
  );
};

StatusIncidentPretty.displayName = 'StatusIncidentPretty';


export default StatusIncidentPretty;
