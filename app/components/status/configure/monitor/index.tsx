import './styles.scss';

// import dependencies
import { Button } from '@lunalytics/ui';
import { observer } from 'mobx-react-lite';

// import local files
import Dropdown from '../../../ui/dropdown';
import StatusConfigureMonitorItem from './item';
import useDropdown from '../../../../hooks/useDropdown';
import useGlobalContext from '../../../../context/global';

interface StatusConfigureMonitorProps {
  componentId: string;
  getValues: (componentId: string) => {
    autoAdd: boolean;
    monitors: string[];
  };
  updateAutoAdd: (value: boolean) => void;
  addSelectedMonitor: (monitorId: string) => void;
  addAllMonitors: () => void;
  removeMonitor: (monitorId: string) => void;
}

const StatusConfigureMonitor = ({
  componentId,
  getValues,
  updateAutoAdd,
  addSelectedMonitor,
  addAllMonitors,
  removeMonitor,
}: StatusConfigureMonitorProps) => {
  const { allMonitors, getMonitor } = useGlobalContext();
  const { dropdownIsOpen, toggleDropdown } = useDropdown();

  const { autoAdd, monitors } = getValues(componentId);

  const dropdownOptions = allMonitors.filter((monitor) => {
    return !monitors.includes(monitor.monitorId);
  });

  return (
    <div className="scm-container">
      <div className="input-label">Monitors</div>
      <div className="input-short-description" style={{ marginTop: '-12px' }}>
        Select monitors to display on the status block.
      </div>
      {!autoAdd && dropdownOptions.length > 0 && (
        <Dropdown.Container
          toggleDropdown={toggleDropdown}
          isOpen={dropdownIsOpen}
        >
          <Dropdown.Trigger
            id="status-configure-monitor-dropdown-trigger"
            asInput
            toggleDropdown={toggleDropdown}
            isOpen={dropdownIsOpen}
          >
            Select a monitor
          </Dropdown.Trigger>

          <Dropdown.List isOpen={dropdownIsOpen} fullWidth>
            {dropdownOptions.map((monitor) => (
              <Dropdown.Item
                id={`status-configure-monitor-dropdown-item-${monitor.monitorId}`}
                key={monitor.monitorId}
                onClick={() => {
                  addSelectedMonitor(monitor.monitorId);
                  toggleDropdown();
                }}
              >
                {monitor.name}
              </Dropdown.Item>
            ))}
          </Dropdown.List>
        </Dropdown.Container>
      )}

      {!autoAdd && monitors.length > 0 ? (
        <div style={{ marginTop: '12px' }}>
          {monitors.map((monitorId) => (
            <StatusConfigureMonitorItem
              key={monitorId}
              monitor={getMonitor(monitorId)}
              removeMonitor={removeMonitor}
            />
          ))}
        </div>
      ) : null}

      {monitors.length === 0 && !autoAdd ? (
        <div className="scmo-container">
          <div className="scmo-title">
            Select monitors to display on the status page.
          </div>
          <div className="scmo-buttons">
            <Button
              id="status-configure-monitor-add-all-button"
              color="green"
              onClick={addAllMonitors}
            >
              Add all monitors
            </Button>
            <Button
              id="status-configure-monitor-auto-add-button"
              color="green"
              onClick={() => updateAutoAdd(true)}
            >
              Auto add monitors
            </Button>
          </div>
        </div>
      ) : null}

      {autoAdd ? (
        <div className="scmaa-container">
          <div className="scmaa-content">
            <div className="scmaa-title">Auto add monitors</div>
            <div className="scmaa-subtitle">
              All monitors will be visible on this page. As you create more
              monitors they will be added to this page. You can disable auto add
              to manually select specific monitors.
              <br />
              When using auto add, metric graphs will use the basic style.
            </div>
          </div>
          <div>
            <Button
              id="status-configure-monitor-disable-auto-add-button"
              onClick={() => updateAutoAdd(false)}
            >
              Disable auto add
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
};

StatusConfigureMonitor.displayName = 'StatusConfigureMonitor';

export default observer(StatusConfigureMonitor);
