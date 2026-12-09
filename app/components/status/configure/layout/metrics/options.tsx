// import dependencies
import { Input } from '@lunalytics/ui';
import { observer } from 'mobx-react-lite';

// import local files
import Tabs from '../../../../ui/tabs';
import Switch from '../../../../ui/switch';
import StatusConfigureLayoutMetricsTypeBasic from './type/basic';
import StatusConfigureLayoutMetricsTypeNerdy from './type/nerdy';
import StatusConfigureLayoutMetricsTypePretty from './type/pretty';
import useStatusPageContext from '../../../../../context/status-page';

const getGraphType = (
  graphType: string,
  title: string,
  showPing: boolean
) => {
  if (graphType === 'Basic') {
    return (
      <StatusConfigureLayoutMetricsTypeBasic
        showPing={showPing}
        showTitle={title}
      />
    );
  }

  if (graphType === 'Pretty') {
    return (
      <StatusConfigureLayoutMetricsTypePretty
        showPing={showPing}
        showTitle={title}
      />
    );
  }

  if (graphType === 'Nerdy') {
    return (
      <StatusConfigureLayoutMetricsTypeNerdy
        showPing={showPing}
        showTitle={title}
      />
    );
  }

  return null;
};

const StatusConfigureLayoutMetricsOptions = ({
  componentId,
  monitorId,
}: {
  componentId: string;
  monitorId: string;
}) => {
  const { getComponentMonitor, setMonitorValue } = useStatusPageContext();
  const monitor = getComponentMonitor(componentId, monitorId);

  if (!monitor) {
    return null;
  }

  const { graphType, title, showPing } = monitor;

  return (
    <>
      <div className="sclg-title">Graph options</div>
      <div className="sclg-container">
        {getGraphType(graphType, title, showPing)}

        <div className="sclg-options-container">
          <div className="sclg-options-content">
            <Input
              title="Graph title"
              placeholder="Monitors"
              shortDescription="This can be left blank if you don't want a title"
              value={title}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setMonitorValue(componentId, monitorId, 'title', e.target.value)
              }
            />
          </div>
          <div className="sclg-options-content">
            <Tabs
              options={['Basic', 'Pretty', 'Nerdy']}
              label="Graph type"
              id="metric-graph-type"
              activeOption={graphType}
              onChange={(value) =>
                setMonitorValue(componentId, monitorId, 'graphType', value)
              }
            />

            <Switch
              label="Show Ping"
              shortDescription="Show the last latency of the monitor on the graph"
              checked={showPing}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setMonitorValue(
                  componentId,
                  monitorId,
                  'showPing',
                  e.target.checked
                );
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
};

StatusConfigureLayoutMetricsOptions.displayName =
  'StatusConfigureLayoutMetricsOptions';

export default observer(StatusConfigureLayoutMetricsOptions);
