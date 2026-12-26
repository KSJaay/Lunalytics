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

const StatusUptimeNerdyGraph = ({
  monitor = {},
  indicator,
  // incidents = {},
}: {
  monitor?: { name?: string; status?: string; created_at?: string };
  indicator: 'Icon' | 'Text';
  incidents?: unknown[];
}) => {
  const { t } = useTranslation();
  const iconOrText =
    statusAndText[indicator][monitor.status ?? 'Operational'] ||
    statusAndText[indicator].Operational;
  const indicatorContent =
    indicator === 'Text' ? t(iconOrText as string) : iconOrText;

  return (
    <div className="sung-content">
      <div className="sung-header">
        <div className="sung-title">{monitor.name || t('common.monitor')}</div>
        <div className={`sung-subtitle ${monitor.status}`}>
          {indicatorContent}
        </div>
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
        <div>{t('status.configure.shared.daysAgo', { count: 90 })}</div>
        <div className="sung-footer-line"></div>
        <div>
          {t('status.configure.shared.uptimePercent', { percent: 100 })}
        </div>
        <div className="sung-footer-line"></div>
        <div>{t('common.today')}</div>
      </div>
    </div>
  );
};

StatusUptimeNerdyGraph.displayName = 'StatusUptimeNerdyGraph';

export default StatusUptimeNerdyGraph;
