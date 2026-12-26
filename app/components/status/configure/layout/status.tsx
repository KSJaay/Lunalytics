import './status.scss';

// import dependencies
import { useMemo } from 'react';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';
import { FiMinimize, FiMaximize } from 'react-icons/fi';

// import local files
import {
  FaCircleCheck,
  FaClock,
  FaTrashCan,
  IoWarning,
  RiIndeterminateCircleFill,
} from '../../../icons';
import Tabs from '../../../ui/tabs';
import {
  statusBarDesign,
  statusSizes,
} from '../../../../../shared/constants/status';
import { affectTextIds } from '../../../../../shared/constants/incident';
import useStatusPageContext from '../../../../context/status-page';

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
  Outage: 'status.configure.shared.statusText.degradedService',
};

const StatusConfigureLayoutStatus = ({
  componentId,
}: {
  componentId: string;
}) => {
  const { t } = useTranslation();
  const { setComponentValue, getComponent, removeComponent, layoutItems } =
    useStatusPageContext();
  const component = useMemo(
    () => getComponent(componentId),
    [componentId, JSON.stringify(layoutItems)]
  );

  if (!component || component.type !== 'status') {
    return null;
  }

  const { icon, design, size, status, titleSize, isMinimized } = component;

  const enableLabel = t('status.configure.shared.enable');
  const disableLabel = t('status.configure.shared.disable');

  return (
    <>
      <div className="scc-block">
        <div className="scc-title">{t('common.status')}</div>

        <div className="scl-menu">
          <div
            className="scl-minimize"
            onClick={() =>
              setComponentValue(componentId, 'isMinimized', !isMinimized)
            }
          >
            {isMinimized ? (
              <FiMaximize />
            ) : (
              <FiMinimize />
            )}
          </div>

          <div className="scl-bin" onClick={() => removeComponent(componentId)}>
            <FaTrashCan />
          </div>
        </div>

        <div className={`scs-content ${size} ${design} ${status}`}>
          <div className={`scs-title ${titleSize}`}>
            {icon ? icons[status] : null}
            {statusText[status] ? t(statusText[status]) : null}
          </div>
        </div>

        {!isMinimized && (
          <div className="scs-options">
            <div className="scl-options-column">
              <Tabs
                label={t('status.configure.shared.incidentColor')}
                id="status-incident-color"
                options={affectTextIds}
                activeOption={status}
                onChange={(value) =>
                  setComponentValue(componentId, 'status', value)
                }
                shortDescription={t('status.configure.shared.testingOnly')}
              />
              <Tabs
                label={t('status.configure.shared.bannerSize')}
                id="status-banner-size"
                options={statusSizes}
                activeOption={size}
                onChange={(value) =>
                  setComponentValue(componentId, 'size', value)
                }
                shortDescription={t(
                  'status.configure.shared.bannerSizeDescription'
                )}
              />
              <Tabs
                label={t('status.configure.shared.titleSize')}
                id="status-title-size"
                options={statusSizes}
                activeOption={titleSize}
                onChange={(value) =>
                  setComponentValue(componentId, 'titleSize', value)
                }
              />
            </div>
            <div className="scl-options-column">
              <Tabs
                label={t('status.configure.layout.status.showIcon')}
                id="status-show-icon"
                options={[enableLabel, disableLabel]}
                activeOption={icon ? enableLabel : disableLabel}
                onChange={(value) =>
                  setComponentValue(componentId, 'icon', value === enableLabel)
                }
                shortDescription={t(
                  'status.configure.layout.status.showIconDescription'
                )}
              />
              <Tabs
                label={t('status.configure.shared.design')}
                id="status-design"
                options={statusBarDesign}
                activeOption={design}
                onChange={(value) =>
                  setComponentValue(componentId, 'design', value)
                }
                shortDescription={t(
                  'status.configure.shared.designDescription'
                )}
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
};

StatusConfigureLayoutStatus.displayName = 'StatusConfigureLayoutStatus';

export default observer(StatusConfigureLayoutStatus);
