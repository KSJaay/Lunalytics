// import dependencies
import { FaTriangleExclamation } from 'react-icons/fa6';

// import local files
import {
  FaCircleCheck,
  FaClock,
  IoWarning,
  RiIndeterminateCircleFill,
} from '../../../../../icons';

const statusAndText: Record<
  'Icon' | 'Text',
  Record<string, React.ReactNode>
> = {
  Icon: {
    Operational: <FaCircleCheck />,
    Maintenance: <FaClock />,
    Incident: <IoWarning />,
    Degraded: <FaTriangleExclamation />,
    Outage: <RiIndeterminateCircleFill />,
  },
  Text: {
    Operational: 'Operational',
    Maintenance: 'Maintenance',
    Incident: 'Incident',
    Degraded: 'Degraded Service',
    Outage: 'Outage',
  },
};

const StatusUptimeNerdyGraph = ({
  monitor = {},
  indicator,
  // incidents = {},
}: {
  monitor?: { name?: string; status?: string; created_at?: string };
  indicator: 'Icon' | 'Text';
  incidents?: unknown[];
}) => {
  const iconOrText =
    statusAndText[indicator][monitor.status ?? 'Operational'] ||
    statusAndText[indicator].Operational;

  return (
    <div className="sung-content">
      <div className="sung-header">
        <div className="sung-title">{monitor.name || 'Monitor'}</div>
        <div className={`sung-subtitle ${monitor.status}`}>{iconOrText}</div>
      </div>
      <div className={`sung-pills-container ${monitor.status}`}>
        {Array.from({ length: 90 }).map((_, i) => {
          const date = new Date();
          date.setDate(date.getDate() - (90 - (i + 1)));
          // const dateString = date.toISOString().split('T')[0];

          const statusColor =
            monitor.created_at &&
            date.getTime() < new Date(monitor.created_at).getTime()
              ? 'gray'
              : 'Operational';

          return <div key={i} className={statusColor}></div>;
        })}
      </div>
      <div className="sung-footer">
        <div>90 days ago</div>
        <div
          style={{
            flex: 1,
            backgroundColor: 'var(--accent-600)',
            height: '2px',
          }}
        ></div>
        <div>100% uptime</div>
        <div
          style={{
            flex: 1,
            backgroundColor: 'var(--accent-600)',
            height: '2px',
          }}
        ></div>
        <div>Today</div>
      </div>
    </div>
  );
};

StatusUptimeNerdyGraph.displayName = 'StatusUptimeNerdyGraph';

export default StatusUptimeNerdyGraph;
