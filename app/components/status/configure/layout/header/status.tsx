// import dependencies
import dayjs from 'dayjs';
import { useMemo } from 'react';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';

// import local files
import { PiDotsSixVerticalBold } from '../../../../icons';
import useStatusPageContext from '../../../../../context/status-page';

const StatusConfigureLayoutHeaderStatus = ({
  componentId,
  isModal,
}: {
  componentId: string;
  isModal: boolean;
}) => {
  const { t } = useTranslation();
  const { getComponent, layoutItems } = useStatusPageContext(isModal);

  const component = useMemo(
    () => getComponent(componentId),
    [componentId, JSON.stringify(layoutItems)]
  );

  if (!component || component.type !== 'header') {
    return null;
  }

  const {
    status: { showTitle, showStatus, titleSize, statusSize, alignment },
  } = component;

  const date = dayjs().format('HH:mm:ss');

  return (
    <div
      data-swapy-item="status"
      className={`sclh-status-container ${alignment}`}
    >
      {showTitle || showStatus ? (
        <div className="sclh-status-handle-button">
          <PiDotsSixVerticalBold />
        </div>
      ) : null}
      <div>
        {showTitle ? (
          <div className={`sclh-status-title ${titleSize}`}>
            {t('status.configure.shared.serviceStatus')}
          </div>
        ) : null}
        {showStatus ? (
          <div className={`sclh-status-subtitle ${statusSize}`}>
            <div>
              {t('status.configure.shared.lastCheckAt', { time: date })}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

StatusConfigureLayoutHeaderStatus.displayName =
  'StatusConfigureLayoutHeaderStatus';

export default observer(StatusConfigureLayoutHeaderStatus);
