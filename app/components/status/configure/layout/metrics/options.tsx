// import dependencies
import { Input } from '@lunalytics/ui';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';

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
  const { t } = useTranslation();
  const { getComponentMonitor, setMonitorValue } = useStatusPageContext();
  const monitor = getComponentMonitor(componentId, monitorId);

  if (!monitor) {
    return null;
  }

  const { graphType, title, showPing } = monitor;

  return (
    <>
      <div className="sclg-title">
        {t('status.configure.shared.graphOptions')}
      </div>
      <div className="sclg-container">
        {getGraphType(graphType, title, showPing)}

        <div className="sclg-options-container">
          <div className="sclg-options-content">
            <Input
              title={t('status.configure.layout.metrics.graphTitle')}
              placeholder={t('common.monitors')}
              shortDescription={t(
                'status.configure.shared.titleBlankDescription'
              )}
              value={title}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setMonitorValue(componentId, monitorId, 'title', e.target.value)
              }
            />
          </div>
          <div className="sclg-options-content">
            <Tabs
              options={['Basic', 'Pretty', 'Nerdy']}
              label={t('status.configure.shared.graphType')}
              id="metric-graph-type"
              activeOption={graphType}
              onChange={(value) =>
                setMonitorValue(componentId, monitorId, 'graphType', value)
              }
            />

            <Switch
              label={t('status.configure.layout.metrics.showPingOption')}
              shortDescription={t(
                'status.configure.layout.metrics.showPingOptionDescription'
              )}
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
