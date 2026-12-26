// import dependencies
import { useTranslation } from 'react-i18next';

// import local files
import StatusLayoutLineChart from '../../../layout/metrics/type/chart/line';

interface MetricHeartbeat {
  date?: string;
  time?: number;
  latency: number;
}

const StatusPageMetricsBasicGraph = ({
  title,
  showPing,
  heartbeats = [],
}: {
  title?: string | false;
  showPing?: boolean;
  heartbeats?: MetricHeartbeat[];
}) => {
  const { t } = useTranslation();

  if (heartbeats.length === 0)
    return (
      <div className="spmb-graph">
        <div className="spmb-header">
          <div className="spmb-title">{title}</div>
        </div>
        <div className="spm-graph">
          <div className="spm-graph-empty">
            {t('status.configure.preview.noHeartbeats')}
          </div>
        </div>
      </div>
    );

  const lastHeartbeat = heartbeats[heartbeats.length - 1];
  const ms = lastHeartbeat.latency;

  return (
    <div className="spmb-graph">
      <div className="spmb-header">
        <div className="spmb-title">{title}</div>
        {showPing && (
          <div className="spmb-subtitle">
            {t('status.configure.shared.latencyMs', {
              latency: ms.toLocaleString(),
            })}
          </div>
        )}
      </div>
      <div className="spm-graph">
        <StatusLayoutLineChart heartbeats={heartbeats} />
      </div>
    </div>
  );
};

StatusPageMetricsBasicGraph.displayName = 'StatusPageMetricsBasicGraph';

export default StatusPageMetricsBasicGraph;
