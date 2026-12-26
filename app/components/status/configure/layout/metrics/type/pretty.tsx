// import dependencies
import { useTranslation } from 'react-i18next';

// import local files
import StatusLayoutLineChart from './chart/line';

const StatusConfigureLayoutMetricsTypePretty = ({ showPing, showTitle }) => {
  const { t } = useTranslation();
  return (
    <div className="sclh-content">
      <div className="sclgp-container">
        {showTitle ? (
          <div className="sclgp-header">
            <div className="sclgp-title">{showTitle}</div>
          </div>
        ) : null}

        <div className="sclgp-stats-container">
          {showPing ? (
            <div className="sclgp-stats-content">
              <div className="sclgp-stats-item">
                <div className="sclgp-stats-title">
                  {t('common.responseTime')}
                </div>
                <div className="sclgp-stats-subtitle">
                  {t('status.configure.shared.latencyMs', { latency: 120 })}
                </div>
              </div>

              <div className="sclgp-stats-item">
                <div className="sclgp-stats-title">{t('common.lastCheck')}</div>
                <div className="sclgp-stats-subtitle">
                  {t('status.configure.shared.secondsAgo', { count: 32 })}
                </div>
              </div>
            </div>
          ) : null}

          <div className="sclm-content sclm-content-flex">
            <StatusLayoutLineChart />
          </div>
        </div>
      </div>
    </div>
  );
};

StatusConfigureLayoutMetricsTypePretty.displayName =
  'StatusConfigureLayoutMetricsTypePretty';

export default StatusConfigureLayoutMetricsTypePretty;
