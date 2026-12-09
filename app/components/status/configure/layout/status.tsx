import './status.scss';

// import dependencies
import { useMemo } from 'react';
import { observer } from 'mobx-react-lite';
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
  Outage: 'Degraded Service',
};

const StatusConfigureLayoutStatus = ({
  componentId,
}: {
  componentId: string;
}) => {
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

  return (
    <>
      <div className="scc-block">
        <div className="scc-title">Status</div>

        <div className="scl-menu">
          <div
            className="scl-minimize"
            onClick={() =>
              setComponentValue(componentId, 'isMinimized', !isMinimized)
            }
          >
            {isMinimized ? (
              <FiMaximize style={{ width: '20px', height: '20px' }} />
            ) : (
              <FiMinimize style={{ width: '20px', height: '20px' }} />
            )}
          </div>

          <div className="scl-bin" onClick={() => removeComponent(componentId)}>
            <FaTrashCan style={{ width: '20px', height: '20px' }} />
          </div>
        </div>

        <div className={`scs-content ${size} ${design} ${status}`}>
          <div className={`scs-title ${titleSize}`}>
            {icon ? icons[status] : null}
            {statusText[status]}
          </div>
        </div>

        {!isMinimized && (
          <div className="scs-options">
            <div style={{ flex: 1 }}>
              <Tabs
                label="Incident color"
                id="status-incident-color"
                options={affectTextIds}
                activeOption={status}
                onChange={(value) =>
                  setComponentValue(componentId, 'status', value)
                }
                shortDescription="This is for testing only and will not be saved"
              />
              <Tabs
                label="Banner size"
                id="status-banner-size"
                options={statusSizes}
                activeOption={size}
                onChange={(value) =>
                  setComponentValue(componentId, 'size', value)
                }
                shortDescription="Change the size of the status banner"
              />
              <Tabs
                label="Title size"
                id="status-title-size"
                options={statusSizes}
                activeOption={titleSize}
                onChange={(value) =>
                  setComponentValue(componentId, 'titleSize', value)
                }
              />
            </div>
            <div style={{ flex: 1 }}>
              <Tabs
                label="Show icon"
                id="status-show-icon"
                options={['Enable', 'Disable']}
                activeOption={icon ? 'Enable' : 'Disable'}
                onChange={(value) =>
                  setComponentValue(componentId, 'icon', value === 'Enable')
                }
                shortDescription="Show the status icon"
              />
              <Tabs
                label="Design"
                id="status-design"
                options={statusBarDesign}
                activeOption={design}
                onChange={(value) =>
                  setComponentValue(componentId, 'design', value)
                }
                shortDescription="Change the design of the status banner"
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
