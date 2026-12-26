// import dependencies
import dayjs from 'dayjs';
import relativeDayjs from 'dayjs/plugin/relativeTime';
import { useTranslation } from 'react-i18next';

// import local files
import StatusLayoutLineChart from '../../../layout/metrics/type/chart/line';

dayjs.extend(relativeDayjs);

interface MetricHeartbeat {
  date?: string;
  time?: number;
  latency: number;
}

const StatusPageMetricsNerdyGraph = ({
  title,
  showPing,
  heartbeats = [],
  incidentCount = 0,
}: {
  title?: string;
  showPing?: boolean;
  heartbeats?: MetricHeartbeat[];
  incidentCount?: number;
}) => {
  const { t } = useTranslation();

  if (!heartbeats.length) return null;

  const lastHeartbeat = heartbeats[0];
  const ms = lastHeartbeat.latency;

  const uptimePercentage =
    heartbeats.length === 0
      ? 100
      : ((heartbeats.length - incidentCount) / heartbeats.length) * 100;

  return (
    <div className="spmb-graph">
      <div className="spmb-header">
        <div className="spmb-title">{title}</div>
      </div>
      <div className="spmn-container">
        {showPing ? (
          <div className="spmn-content">
            <div className="spmn-item">
              <div className="spmn-title">{t('common.uptime')}</div>
              <div className="spmn-subtitle">
                {uptimePercentage.toFixed(2).replace(/\.00$/, '')}%
              </div>
            </div>
            <div className="spmn-item">
              <div className="spmn-title">{t('common.responseTime')}</div>
              <div className="spmn-subtitle">
                {t('status.configure.shared.latencyMs', {
                  latency: ms.toLocaleString(),
                })}
              </div>
            </div>
            <div className="spmn-item">
              <div className="spmn-title">
                {t('status.configure.shared.outages')}
              </div>
              <div className="spmn-subtitle">
                {t('status.configure.shared.outagesCount', {
                  count: incidentCount,
                })}
              </div>
            </div>
            <div className="spmn-item">
              <div className="spmn-title">{t('common.lastCheck')}</div>
              <div className="spmn-subtitle">
                {dayjs(lastHeartbeat.date).fromNow()}
              </div>
            </div>
          </div>
        ) : null}

        <div className="spm-graph">
          <StatusLayoutLineChart heartbeats={heartbeats} />
        </div>
      </div>
    </div>
  );
};

StatusPageMetricsNerdyGraph.displayName = 'StatusPageMetricsNerdyGraph';

export default StatusPageMetricsNerdyGraph;
