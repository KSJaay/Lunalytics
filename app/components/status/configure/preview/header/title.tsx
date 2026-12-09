// import dependencies
import classNames from 'classnames';
import type { StatusPageLayoutHeaderProps } from '../../../../../../shared/types/context/status-page';

const StatusPageHeaderTitle = ({
  homepageUrl = '/',
  title = {
    showLogo: true,
    showTitle: true,
    logoSize: 'M',
    titleSize: 'M',
    rotation: 'Horizontal',
    alignment: 'Left',
    position: 'Left',
  },
  logo = '/logo.svg',
  titleText = 'Lunalytics',
}: {
  homepageUrl?: string;
  title?: StatusPageLayoutHeaderProps['title'];
  logo?: string;
  titleText?: string;
}) => {
  if (!title.showLogo && !title.showTitle) {
    return null;
  }

  const containerClasses = classNames('spht-logo-container', {
    [title.rotation]: true,
    [title.alignment]: true,
    [`position-${title.position}`]: true,
  });

  const logoClasses = classNames('spht-logo-image', {
    [title.logoSize]: title.showLogo,
  });

  const titleClasses = classNames('spht-logo-title', {
    [title.titleSize]: title.showTitle,
  });

  return (
    <a className={containerClasses} href={homepageUrl}>
      {title.showLogo && <img src={logo} alt="logo" className={logoClasses} />}
      {title.showTitle && <div className={titleClasses}>{titleText}</div>}
    </a>
  );
};

StatusPageHeaderTitle.displayName = 'StatusPageHeaderTitle';

export default StatusPageHeaderTitle;
