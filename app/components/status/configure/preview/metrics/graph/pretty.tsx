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

const StatusPageMetricsPrettyGraph = ({
  title,
  showPing,
  heartbeats = [],
}: {
  title?: string | false;
  showPing?: boolean;
  heartbeats?: MetricHeartbeat[];
}) => {
  const { t } = useTranslation();

  if (!heartbeats.length) return null;

  const lastHeartbeat = heartbeats[0];
  const ms = lastHeartbeat.latency;

  return (
    <div className="spmb-graph">
      <div className="spmb-header">
        <div className="spmb-title">{title}</div>
      </div>
      <div className="spmp-container">
        {showPing ? (
          <div className="spmp-content">
            <div className="spmp-item">
              <div className="spmp-title">{t('common.responseTime')}</div>
              <div className="spmp-subtitle">
                {t('status.configure.shared.latencyMs', {
                  latency: ms.toLocaleString(),
                })}
              </div>
            </div>

            <div className="spmp-item">
              <div className="spmp-title">{t('common.lastCheck')}</div>
              <div className="spmp-subtitle">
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

StatusPageMetricsPrettyGraph.displayName = 'StatusPageMetricsPrettyGraph';

export default StatusPageMetricsPrettyGraph;
