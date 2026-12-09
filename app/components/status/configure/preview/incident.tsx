import '../layout/incidents/styles.scss';

// import local files
import StatusIncidentBasic from '../layout/incidents/design/basic';
import StatusIncidentPretty from '../layout/incidents/design/pretty';
import StatusIncidentSimple from '../layout/incidents/design/simple';

interface StatusPageIncidentProps {
  incidents?: IncidentMessage[];
  design?: string;
  status?: string;
  size?: string;
  titleSize?: string;
  title?: string;
}

interface IncidentMessage {
  message: string;
  created_at: number | string;
  status: string;
}

const StatusPageIncident = ({
  incidents = [],
  design = '',
  status = '',
  size = '',
  titleSize = '',
  title = '',
}: StatusPageIncidentProps) => {
  if (status === 'Operational') {
    return null;
  }

  if (design === 'Minimal') {
    return <StatusIncidentBasic status={status} incidents={incidents} />;
  }

  if (design === 'Pretty') {
    return (
      <StatusIncidentPretty
        incidents={incidents}
        status={status}
        size={size}
        titleSize={titleSize}
        title={title}
      />
    );
  }

  return (
    <StatusIncidentSimple
      incidents={incidents}
      status={status}
      size={size}
      titleSize={titleSize}
      title={title}
    />
  );
};

StatusPageIncident.displayName = 'StatusPageIncident';

export default StatusPageIncident;
