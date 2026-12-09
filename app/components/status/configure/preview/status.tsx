// import dependencies
import classNames from 'classnames';

// import local files
import {
  FaCircleCheck,
  FaClock,
  IoWarning,
  RiIndeterminateCircleFill,
} from '../../../icons';

const icons: Record<string, React.ReactNode> = {
  Operational: <FaCircleCheck style={{ width: '32px', height: '32px' }} />,
  Maintenance: <FaClock style={{ width: '32px', height: '32px' }} />,
  Incident: <IoWarning style={{ width: '32px', height: '32px' }} />,
  Outage: (
    <RiIndeterminateCircleFill style={{ width: '32px', height: '32px' }} />
  ),
};

const statusText: Record<string, string> = {
  Operational: 'All Systems Operational',
  Maintenance: 'Scheduled Maintenance',
  Incident: 'Partially Degraded Service',
  Outage: 'Major Outage',
};

const StatusPageStatus = ({
  icon = true,
  design = 'Simple',
  size = 'M',
  status = 'Operational',
  titleSize = 'M',
}) => {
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
          {statusText[status]}
        </div>
      </div>
    </div>
  );
};

StatusPageStatus.displayName = 'StatusPageStatus';

export default StatusPageStatus;
