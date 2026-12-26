// import dependencies
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';

// import local files
import {
  FaCircleCheck,
  FaClock,
  IoWarning,
  RiIndeterminateCircleFill,
} from '../../../icons';

const icons: Record<string, React.ReactNode> = {
  Operational: <FaCircleCheck />,
  Maintenance: <FaClock />,
  Incident: <IoWarning />,
  Outage: <RiIndeterminateCircleFill />,
};

const statusText: Record<string, string> = {
  Operational: 'status.configure.shared.statusText.allSystemsOperational',
  Maintenance: 'status.configure.shared.statusText.scheduledMaintenance',
  Incident: 'status.configure.shared.statusText.partiallyDegradedService',
  Outage: 'status.configure.shared.statusText.majorOutage',
};

const StatusPageStatus = ({
  icon = true,
  design = 'Simple',
  size = 'M',
  status = 'Operational',
  titleSize = 'M',
}) => {
  const { t } = useTranslation();
  const contentClasses = classNames('sps-content', {
    [size]: true,
    [design]: true,
    [status]: true,
  });

  const titleClasses = classNames('sps-title', {
    [titleSize]: true,
  });

  return (
    <div className="sps-container">
      <div className={contentClasses}>
        <div className={titleClasses}>
          {icon ? icons[status] : null}
          {statusText[status] ? t(statusText[status]) : null}
        </div>
      </div>
    </div>
  );
};

StatusPageStatus.displayName = 'StatusPageStatus';

export default StatusPageStatus;
