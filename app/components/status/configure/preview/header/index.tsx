import './style.scss';

// import dependencies
import { useMemo } from 'react';

// import local files
import StatusPageHeaderStatus from './status';
import StatusPageHeaderTitle from './title';
import type { StatusPageLayoutHeaderProps } from '../../../../../../shared/types/context/status-page';

interface StatusPageHeaderProps {
  title?: StatusPageLayoutHeaderProps['title'];
  status?: StatusPageLayoutHeaderProps['status'];
  homepageUrl?: string;
  logo?: string;
  titleText?: string;
  lastUpdated?: string;
}

const StatusPageHeader = ({
  title = {
    showLogo: true,
    showTitle: true,
    logoSize: 'M',
    titleSize: 'M',
    rotation: 'Horizontal',
    alignment: 'Left',
    position: 'Left',
  },
  status = {
    showTitle: true,
    showStatus: true,
    titleSize: 'M',
    statusSize: 'XS',
    alignment: 'Right',
    position: 'Right',
  },
  homepageUrl = '/',
  logo = '/logo.svg',
  titleText = 'Lunalytics',
  lastUpdated = new Date().toISOString(),
}: StatusPageHeaderProps) => {
  const orders = useMemo(() => {
    const positions: string[] = [];
    if (title.showLogo || title.showTitle) {
      positions.push(title.position);
    }

    if (status.showStatus || status.showTitle) {
      positions.push(status.position);
    }

    if (positions.length < 1) {
      return null;
    }

    if (positions.length === 1) {
      if (positions[0] === 'Left') {
        return [1, 2];
      } else if (positions[0] === 'Center') {
        return [0, 2];
      } else if (positions[0] === 'Right') {
        return [0, 1];
      }
    }

    if (!positions.includes('Left')) {
      return [0];
    } else if (!positions.includes('Center')) {
      return [1];
    } else if (!positions.includes('Right')) {
      return [2];
    }
  }, [title, status]);

  if (!orders) return null;

  return (
    <div className="status-page-header-container">
      <StatusPageHeaderTitle
        homepageUrl={homepageUrl}
        title={title}
        logo={logo}
        titleText={titleText}
      />
      <StatusPageHeaderStatus status={status} lastUpdated={lastUpdated} />

      {orders.map((order, index) => (
        <div key={index} style={{ order: order }}></div>
      ))}
    </div>
  );
};

StatusPageHeader.displayName = 'StatusPageHeader';

export default StatusPageHeader;
