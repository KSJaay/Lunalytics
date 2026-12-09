// import dependencies
import { useMemo } from 'react';
import classNames from 'classnames';
import { Input } from '@lunalytics/ui';
import { observer } from 'mobx-react-lite';
import { FiMaximize, FiMinimize } from 'react-icons/fi';

// import local files
import { FaTrashCan } from '../../../../icons';
import Tabs from '../../../../ui/tabs';
import {
  StatusUptimeBasicGraph,
  StatusUptimeNerdyGraph,
  StatusUptimePrettyGraph,
} from './graph';
import StatusConfigureMonitor from '../../monitor';
import {
  statusGraphDesigns,
  statusIndicators,
} from '../../../../../../shared/constants/status';
import { affectTextIds } from '../../../../../../shared/constants/incident';
import useStatusPageContext from '../../../../../context/status-page';
import useGlobalContext from '../../../../../context/global';

const StatusConfigureLayoutUptime = ({
  componentId,
}: {
  componentId: string;
}) => {
  const { getMonitor, allMonitors } = useGlobalContext();

  const { getComponent, setComponentValue, removeComponent, layoutItems } =
    useStatusPageContext();

  const component = useMemo(
    () => getComponent(componentId),
    [componentId, JSON.stringify(layoutItems)]
  );

  if (!component || component.type !== 'uptime') {
    return null;
  }

  const {
    title,
    monitors,
    graphType,
    status,
    statusIndicator,
    isMinimized,
    autoAdd,
  } = component;

  const graphClass = classNames({
    'subg-container': graphType === 'Basic',
    'supg-container': graphType === 'Pretty',
    'sung-container': graphType === 'Nerdy',
  });

  const updateAutoAdd = (value: boolean) => {
    setComponentValue(componentId, 'autoAdd', value);
    if (value) {
      addAllMonitors();
    } else {
      setComponentValue(componentId, 'monitors', []);
    }
  };

  const addSelectedMonitor = (monitorId: string) => {
    setComponentValue(componentId, 'monitors', [...monitors, monitorId]);
  };

  const addAllMonitors = () => {
    setComponentValue(
      componentId,
      'monitors',
      allMonitors.map((monitor) => monitor.monitorId)
    );
  };

  const removeMonitor = (monitorId: string) => {
    setComponentValue(
      componentId,
      'monitors',
      monitors.filter((id) => id !== monitorId)
    );
  };

  const graphTitle = title.trim();

  return (
    <>
      <div className="scc-block">
        <div className="scc-title">Uptime graph</div>

        <div className="scl-menu">
          <div
            className="scl-minimize"
            onClick={() =>
              setComponentValue(componentId, 'isMinimized', !isMinimized)
            }
          >
            {isMinimized ? (
              <FiMaximize style={{ width: '20px', height: '20px' }} />
            ) : (
              <FiMinimize style={{ width: '20px', height: '20px' }} />
            )}
          </div>

          <div className="scl-bin" onClick={() => removeComponent(componentId)}>
            <FaTrashCan style={{ width: '20px', height: '20px' }} />
          </div>
        </div>

        <div className={graphClass}>
          {graphTitle && (
            <div
              style={{
                fontSize: 'var(--font-2xl)',
                fontWeight: '700',
                paddingLeft: '4px',
              }}
            >
              {graphTitle}
            </div>
          )}
          <div>
            {monitors.length === 0 && (
              <StatusUptimeBasicGraph indicator={statusIndicator} />
            )}

            {monitors.length > 0 &&
              monitors.map((monitorId) => {
                const monitor = getMonitor(monitorId);

                if (graphType === 'Pretty') {
                  return (
                    <StatusUptimePrettyGraph
                      key={monitorId}
                      monitor={{ ...monitor, status }}
                      indicator={statusIndicator}
                    />
                  );
                }

                if (graphType === 'Nerdy') {
                  return (
                    <StatusUptimeNerdyGraph
                      key={monitorId}
                      monitor={{ ...monitor, status }}
                      indicator={statusIndicator}
                    />
                  );
                }

                return (
                  <StatusUptimeBasicGraph
                    key={monitorId}
                    monitor={{ ...monitor, status }}
                    indicator={statusIndicator}
                  />
                );
              })}
          </div>
        </div>

        {!isMinimized && (
          <StatusConfigureMonitor
            componentId={componentId}
            getValues={() => ({ autoAdd, monitors })}
            updateAutoAdd={updateAutoAdd}
            addSelectedMonitor={addSelectedMonitor}
            addAllMonitors={addAllMonitors}
            removeMonitor={removeMonitor}
          />
        )}

        {!isMinimized && (
          <div className="sclh-content">
            <div style={{ flex: 1 }}>
              <Input
                title="Title"
                placeholder="Monitors"
                subtitle="This can be left blank if you don't want a title"
                value={title}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setComponentValue(componentId, 'title', e.target.value)
                }
              />
              <Tabs
                label="Incident color"
                id="uptime-incident-color"
                options={affectTextIds}
                activeOption={status}
                onChange={(value) =>
                  setComponentValue(componentId, 'status', value)
                }
                shortDescription="This is for testing only and will not be saved"
              />
              <Tabs
                label="Graph type"
                id="uptime-graph-type"
                options={statusGraphDesigns}
                activeOption={graphType}
                onChange={(value) =>
                  setComponentValue(componentId, 'graphType', value)
                }
              />
              <Tabs
                label="Status indicator"
                id="uptime-status-indicator"
                options={statusIndicators}
                activeOption={statusIndicator}
                onChange={(value) =>
                  setComponentValue(componentId, 'statusIndicator', value)
                }
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
};

StatusConfigureLayoutUptime.displayName = 'StatusConfigureLayoutUptime';

export default observer(StatusConfigureLayoutUptime);
