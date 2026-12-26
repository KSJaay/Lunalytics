// import dependencies
import { useTranslation } from 'react-i18next';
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
    Operational: 'status.configure.shared.statusText.operational',
    Maintenance: 'status.configure.shared.statusText.maintenance',
    Incident: 'common.incident',
    Degraded: 'status.configure.shared.statusText.degradedService',
    Outage: 'status.configure.shared.statusText.outage',
  },
};

const StatusUptimeBasicGraph = ({
  monitor = {},
  indicator,
}: {
  monitor?: { name?: string; status?: string };
  indicator: 'Icon' | 'Text';
}) => {
  const { t } = useTranslation();
  const iconOrText =
    statusAndText[indicator][monitor.status ?? 'Operational'] ||
    statusAndText[indicator].Operational;
  const indicatorContent =
    indicator === 'Text' ? t(iconOrText as string) : iconOrText;

  return (
    <div className="subg-content">
      <div className="subg-title">{monitor.name || t('common.monitor')}</div>
      <div className={`subg-icon ${monitor.status}`}>{indicatorContent}</div>
    </div>
  );
};

StatusUptimeBasicGraph.displayName = 'StatusUptimeBasicGraph';

export default StatusUptimeBasicGraph;
