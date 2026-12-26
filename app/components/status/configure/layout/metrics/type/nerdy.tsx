// import dependencies
import { useTranslation } from 'react-i18next';

// import local files
import StatusLayoutLineChart from './chart/line';

const StatusConfigureLayoutMetricsTypeNerdy = ({ showPing, showTitle }) => {
  const { t } = useTranslation();
  return (
    <div className="sclh-content">
      <div className="sclgn-container">
        {showTitle ? (
          <div className="sclgn-header">
            <div className="sclgn-title">{showTitle}</div>
          </div>
        ) : null}

        {showPing ? (
          <div className="sclgn-stats-container">
            <div className="sclgn-stats-content">
              <div className="sclgn-stats-title">{t('common.uptime')}</div>
              <div className="sclgn-stats-subtitle">99.99%</div>
            </div>
            <div className="sclgn-stats-content">
              <div className="sclgn-stats-title">
                {t('common.responseTime')}
              </div>
              <div className="sclgn-stats-subtitle">
                {t('status.configure.shared.latencyMs', { latency: 120 })}
              </div>
            </div>
            <div className="sclgn-stats-content">
              <div className="sclgn-stats-title">
                {t('status.configure.shared.outages')}
              </div>
              <div className="sclgn-stats-subtitle">
                {t('status.configure.shared.outagesCount', { count: 4 })}
              </div>
            </div>
            <div className="sclgn-stats-content">
              <div className="sclgn-stats-title">{t('common.lastCheck')}</div>
              <div className="sclgn-stats-subtitle">
                {t('status.configure.shared.secondsAgo', { count: 32 })}
              </div>
            </div>
          </div>
        ) : null}
        <div className="sclm-content">
          <StatusLayoutLineChart />
        </div>
      </div>
    </div>
  );
};

StatusConfigureLayoutMetricsTypeNerdy.displayName =
  'StatusConfigureLayoutMetricsTypeNerdy';

export default StatusConfigureLayoutMetricsTypeNerdy;
