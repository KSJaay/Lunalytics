// import dependencies
import { useTranslation } from 'react-i18next';

// import local files
import StatusLayoutLineChart from './chart/line';

const StatusConfigureLayoutMetricsTypeBasic = ({ showPing, showTitle }) => {
  const { t } = useTranslation();
  return (
    <div className="sclh-content">
      <div className="sclgb-content">
        {showTitle || showPing ? (
          <div className="sclgb-header">
            <div className="sclgb-title">{showTitle ? showTitle : null}</div>
            {showPing && (
              <div className="sclgb-subtitle ">
                {t('status.configure.shared.latencyMs', { latency: 30 })}
              </div>
            )}
          </div>
        ) : null}
        <div className="sclm-content">
          <StatusLayoutLineChart />
        </div>
      </div>
    </div>
  );
};

StatusConfigureLayoutMetricsTypeBasic.displayName =
  'StatusConfigureLayoutMetricsTypeBasic';

export default StatusConfigureLayoutMetricsTypeBasic;
