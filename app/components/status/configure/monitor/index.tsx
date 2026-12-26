import './styles.scss';

// import dependencies
import { Button } from '@lunalytics/ui';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';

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
  const { t } = useTranslation();
  const { allMonitors, getMonitor } = useGlobalContext();
  const { dropdownIsOpen, toggleDropdown } = useDropdown();

  const { autoAdd, monitors } = getValues(componentId);

  const dropdownOptions = allMonitors.filter((monitor) => {
    return !monitors.includes(monitor.monitorId);
  });

  return (
    <div className="scm-container">
      <div className="input-label">{t('common.monitors')}</div>
      <div className="input-short-description scm-description">
        {t('status.configure.monitor.description')}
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
            {t('status.configure.monitor.selectMonitor')}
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
        <div className="scm-list">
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
            {t('status.configure.monitor.emptyDescription')}
          </div>
          <div className="scmo-buttons">
            <Button
              id="status-configure-monitor-add-all-button"
              color="green"
              onClick={addAllMonitors}
            >
              {t('status.configure.monitor.addAll')}
            </Button>
            <Button
              id="status-configure-monitor-auto-add-button"
              color="green"
              onClick={() => updateAutoAdd(true)}
            >
              {t('status.configure.monitor.autoAdd')}
            </Button>
          </div>
        </div>
      ) : null}

      {autoAdd ? (
        <div className="scmaa-container">
          <div className="scmaa-content">
            <div className="scmaa-title">
              {t('status.configure.monitor.autoAdd')}
            </div>
            <div className="scmaa-subtitle">
              {t('status.configure.monitor.autoAddDescription')}
              <br />
              {t('status.configure.monitor.autoAddBasicStyle')}
            </div>
          </div>
          <div>
            <Button
              id="status-configure-monitor-disable-auto-add-button"
              onClick={() => updateAutoAdd(false)}
            >
              {t('status.configure.monitor.disableAutoAdd')}
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
};

StatusConfigureMonitor.displayName = 'StatusConfigureMonitor';

export default observer(StatusConfigureMonitor);
