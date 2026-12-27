// import dependencies
import { useMemo } from 'react';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';

// import local files
import { PiDotsSixVerticalBold } from '../../../../icons';
import useStatusPageContext from '../../../../../context/status-page';

const StatusConfigureLayoutHeaderLogo = ({
  componentId,
  isModal,
}: {
  componentId: string;
  isModal: boolean;
}) => {
  const { t } = useTranslation();
  const {
    settings: { textColor, title = 'Lunalytics', logo = '/logo.svg' },
    getComponent,
    layoutItems,
  } = useStatusPageContext(isModal);

  const component = useMemo(
    () => getComponent(componentId),
    [componentId, JSON.stringify(layoutItems)]
  );

  if (!component || component.type !== 'header') {
    return null;
  }

  const {
    title: { showLogo, showTitle, logoSize, rotation, titleSize, alignment },
  } = component;

  return (
    <div data-swapy-item="title" className="sclh-logo-container">
      <div className={`sclh-logo-content ${rotation} ${alignment}`}>
        {showLogo ? (
          <div className={`sclh-logo-image ${logoSize}`}>
            <img src={logo} alt={t('status.configure.shared.logoAlt')} />
          </div>
        ) : null}

        {showTitle ? (
          <div
            className={`sclh-logo-title ${titleSize}`}
            style={{ color: textColor }}
          >
            {title}
          </div>
        ) : null}
      </div>

      {showTitle || showLogo ? (
        <div className="sclh-title-handle-button">
          <PiDotsSixVerticalBold />
        </div>
      ) : null}
    </div>
  );
};

StatusConfigureLayoutHeaderLogo.displayName = 'StatusConfigureLayoutHeaderLogo';

export default observer(StatusConfigureLayoutHeaderLogo);
