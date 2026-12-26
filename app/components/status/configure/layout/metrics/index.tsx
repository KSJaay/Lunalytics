import './styles.scss';

// import dependencies
import { Input } from '@lunalytics/ui';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';
import { FiMaximize, FiMinimize } from 'react-icons/fi';

// import local files
import Tabs from '../../../../ui/tabs';
import Switch from '../../../../ui/switch';
import { FaTrashCan } from '../../../../icons';
import StatusConfigureMonitor from '../../monitor';
import StatusConfigureLayoutMetricsOptions from './options';
import StatusConfigureLayoutMetricsDropdown from './dropdown';
import useStatusPageContext from '../../../../../context/status-page';
import { statusGraphTypes } from '../../../../../../shared/constants/status';
import { useMemo } from 'react';
import useGlobalContext from '../../../../../context/global';
import type { StatusPageLayoutMetricsProps } from '../../../../../../shared/types/context/status-page';

const defaultMonitorObject = { graphType: 'Basic', showPing: true };

const getGraphWithType = (
  type: string,
  monitors: StatusPageLayoutMetricsProps['monitors'],
  componentId: string
) => {
  if (type === 'Separate') {
    return monitors.map((monitor) => (
      <StatusConfigureLayoutMetricsOptions
        key={monitor.id}
        monitorId={monitor.id}
        componentId={componentId}
      />
    ));
  }

  if (type === 'Dropdown') {
    const { id, title } = monitors[0] || {};

    if (!id) return null;

    return (
      <StatusConfigureLayoutMetricsDropdown
        componentId={componentId}
        title={title}
      />
    );
  }

  return null;
};

const StatusConfigureLayoutMetrics = ({
  componentId,
}: {
  componentId: string;
}) => {
  const { t } = useTranslation();
  const { allMonitors, getMonitor } = useGlobalContext();
  const { setComponentValue, getComponent, removeComponent, layoutItems } =
    useStatusPageContext();

  const component = useMemo(
    () => getComponent(componentId),
    [componentId, JSON.stringify(layoutItems)]
  );

  if (!component || component.type !== 'metrics') {
    return null;
  }

  const {
    monitors,
    graphType,
    isMinimized,
    autoAdd,
    data: { showName, showPing },
    title,
  } = component;

  const updateAutoAdd = (value: boolean) => {
    setComponentValue(componentId, 'autoAdd', value);
  };

  const addSelectedMonitor = (monitorId: string) => {
    const { name = '' } = getMonitor(monitorId) || {};
    setComponentValue(componentId, 'monitors', [
      ...monitors,
      { id: monitorId, title: name, ...defaultMonitorObject },
    ]);
  };

  const addAllMonitors = () => {
    setComponentValue(
      componentId,
      'monitors',
      allMonitors.map((monitor) => {
        const { name = '' } = getMonitor(monitor.monitorId) || {};
        return { id: monitor.monitorId, title: name, ...defaultMonitorObject };
      })
    );
  };

  const removeMonitor = (monitorId: string) => {
    setComponentValue(
      componentId,
      'monitors',
      monitors.filter((monitor) => monitor.id !== monitorId)
    );
  };

  return (
    <>
      <div className="scc-block">
        <div className="scc-title">
          {t('status.configure.layout.metrics.title')}
        </div>

        <div className="scl-menu">
          <div
            className="scl-minimize"
            onClick={() =>
              setComponentValue(componentId, 'isMinimized', !isMinimized)
            }
          >
            {isMinimized ? (
              <FiMaximize />
            ) : (
              <FiMinimize />
            )}
          </div>

          <div className="scl-bin" onClick={() => removeComponent(componentId)}>
            <FaTrashCan />
          </div>
        </div>
        <div className="sclh-content sclm-preview">
          {monitors.length > 0 && !autoAdd
            ? getGraphWithType(graphType, monitors, componentId)
            : null}
        </div>

        {!isMinimized && (
          <>
            <StatusConfigureMonitor
              componentId={componentId}
              getValues={() => {
                const monitorIds = monitors.map((monitor) => monitor.id);

                return { autoAdd, monitors: monitorIds };
              }}
              updateAutoAdd={updateAutoAdd}
              addSelectedMonitor={addSelectedMonitor}
              addAllMonitors={addAllMonitors}
              removeMonitor={removeMonitor}
            />

            {autoAdd || graphType === 'Dropdown' ? (
              <>
                <Switch
                  label={t('status.configure.layout.metrics.showName')}
                  shortDescription={t(
                    'status.configure.layout.metrics.showNameDescription'
                  )}
                  checked={showName}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setComponentValue(componentId, 'data', {
                      showName: e.target.checked,
                    })
                  }
                />
                <Switch
                  label={t('status.configure.layout.metrics.showPing')}
                  shortDescription={t(
                    'status.configure.layout.metrics.showPingDescription'
                  )}
                  checked={showPing}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setComponentValue(componentId, 'data', {
                      showPing: e.target.checked,
                    })
                  }
                />
              </>
            ) : null}

            <Input
              title={t('common.title')}
              value={title}
              placeholder={t('common.monitors')}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setComponentValue(componentId, 'title', e.target.value)
              }
            />

            <Tabs
              label={t('status.configure.shared.graphType')}
              id="status-graph-type"
              options={statusGraphTypes}
              shortDescription={t(
                'status.configure.layout.metrics.graphTypeDescription'
              )}
              activeOption={graphType}
              onChange={(value) =>
                setComponentValue(componentId, 'graphType', value)
              }
            />
          </>
        )}
      </div>
    </>
  );
};

StatusConfigureLayoutMetrics.displayName = 'StatusConfigureLayoutMetrics';

export default observer(StatusConfigureLayoutMetrics);
