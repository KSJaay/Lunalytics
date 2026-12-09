import './style.scss';

// import local files
import StatusPageMetricsBasicGraph from './graph/basic';
import StatusPageMetricsPrettyGraph from './graph/pretty';
import StatusPageMetricsNerdyGraph from './graph/nerdy';
import { defaultHeartbeats } from '../../../../../constant/status';

interface MetricHeartbeat {
  date?: string;
  time?: number;
  latency: number;
}

interface StatusPageMetricsSeparateProps {
  monitors: Array<{
    monitorId: string;
    id?: string;
    name: string;
    title?: string;
    graphType?: string;
    showPing?: boolean;
    incidentCount?: number;
  }>;
  title: string;
  heartbeats?: Record<string, MetricHeartbeat[]>;
}

const StatusPageMetricsSeparate = ({
  monitors,
  title,
  heartbeats = {},
}: StatusPageMetricsSeparateProps) => {
  return (
    <>
      <div className="spm-title">{title}</div>
      <div className="spm-content">
        {monitors.map((monitor) => {
          const heartbeatsList = heartbeats[monitor.monitorId] || defaultHeartbeats;

          if (monitor?.graphType === 'Pretty') {
            return (
              <StatusPageMetricsPrettyGraph
                key={monitor.id}
                title={monitor.title || monitor.name}
                showPing={monitor.showPing}
                heartbeats={heartbeatsList}
              />
            );
          }

          if (monitor?.graphType === 'Nerdy') {
            return (
              <StatusPageMetricsNerdyGraph
                key={monitor.id}
                title={monitor.title || monitor.name}
                showPing={monitor.showPing}
                heartbeats={heartbeatsList}
                incidentCount={monitor.incidentCount}
              />
            );
          }

          return (
            <StatusPageMetricsBasicGraph
              key={monitor.id}
              title={monitor.title || monitor.name}
              showPing={monitor.showPing}
              heartbeats={heartbeatsList}
            />
          );
        })}
      </div>
    </>
  );
};

StatusPageMetricsSeparate.displayName = 'StatusPageMetricsSeparate';

export default StatusPageMetricsSeparate;
