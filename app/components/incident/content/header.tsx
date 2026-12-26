// import dependencies
import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';
import type { IncidentProps } from '../../../../shared/types/incident';

const IncidentContentHeader = ({
  incident,
}: {
  incident?: IncidentProps | null;
}) => {
  const { t } = useTranslation();

  if (!incident) return null;

  return (
    <div className="ihc-container">
      <div className="ihc-content">
        <div className="ihc-content-title">{t('incident.details.status')}</div>
        <div>
          {t(`incident.status.${incident.status?.toLowerCase()}`, {
            defaultValue: incident.status,
          })}
        </div>
      </div>
      <div className="ihc-content">
        <div className="ihc-content-title">
          {t('incident.details.createdAt')}
        </div>
        <div>
          {dayjs(new Date(incident.created_at)).format('MMMM DD, YYYY HH:mm A')}
        </div>
      </div>
      <div className="ihc-content">
        <div className="ihc-content-title">
          {t('incident.details.lastUpdate')}
        </div>
        <div>
          {dayjs(
            new Date(
              incident.messages[incident.messages.length - 1]?.created_at
            )
          ).format('MMMM DD, YYYY HH:mm A')}
        </div>
      </div>
      <div className="ihc-content">
        <div className="ihc-content-title">
          {t('incident.details.isClosed')}
        </div>
        <div>{incident.isClosed ? t('common.yes') : t('common.no')}</div>
      </div>
    </div>
  );
};

IncidentContentHeader.displayName = 'IncidentContentHeader';

export default IncidentContentHeader;
