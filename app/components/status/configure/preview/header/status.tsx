// import dependencies
import dayjs from 'dayjs';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import type { StatusPageLayoutHeaderProps } from '../../../../../../shared/types/context/status-page';

const StatusPageHeaderStatus = ({
  status = {
    showTitle: true,
    showStatus: true,
    titleSize: 'M',
    statusSize: 'XS',
    alignment: 'Right',
    position: 'Right',
  },
  lastUpdated,
}: {
  status?: StatusPageLayoutHeaderProps['status'];
  lastUpdated: string;
}) => {
  const { t } = useTranslation();

  if (!status.showStatus && !status.showTitle) {
    return null;
  }

  const containerClasses = classNames('spht-status-container', {
    [status.alignment]: true,
    [`position-${status.position}`]: true,
  });

  const titleClasses = classNames('spht-status-title', {
    [status.titleSize]: status.showTitle,
  });

  const subtitleClasses = classNames('spht-status-subtitle', {
    [status.statusSize]: status.showStatus,
  });

  return (
    <a className={containerClasses}>
      {status.showStatus && (
        <div className={titleClasses}>
          {t('status.configure.shared.serviceStatus')}
        </div>
      )}
      {status.showTitle && (
        <div className={subtitleClasses}>
          {t('status.configure.shared.lastCheckAt', {
            time: dayjs(lastUpdated).format('HH:mm:ss'),
          })}
        </div>
      )}
    </a>
  );
};

StatusPageHeaderStatus.displayName = 'StatusPageHeaderStatus';

export default StatusPageHeaderStatus;
