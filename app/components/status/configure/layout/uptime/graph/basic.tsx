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

const StatusUptimeBasicGraph = ({
  monitor = {},
  indicator,
}: {
  monitor?: { name?: string; status?: string };
  indicator: 'Icon' | 'Text';
}) => {
  const iconOrText =
    statusAndText[indicator][monitor.status ?? 'Operational'] ||
    statusAndText[indicator].Operational;

  return (
    <div className="subg-content">
      <div className="subg-title">{monitor.name || 'Monitor'}</div>
      <div className={`subg-icon ${monitor.status}`}>{iconOrText}</div>
    </div>
  );
};

StatusUptimeBasicGraph.displayName = 'StatusUptimeBasicGraph';

export default StatusUptimeBasicGraph;
