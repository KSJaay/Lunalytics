// import dependencies
import { Button } from '@lunalytics/ui';
import { useTranslation } from 'react-i18next';

// import local files
import Dropdown from '../../ui/dropdown';
import timezonesList from '../../../constant/timezones.json';
import useDropdown from '../../../hooks/useDropdown';

const SettingsPersonalisationTimezone = ({ timezone, setTimezone }) => {
  const { t } = useTranslation();
  const { dropdownIsOpen, toggleDropdown } = useDropdown();

  return (
    <div>
      <div className="settings-subtitle">
        {t('settings.personalisation.timezone')}
      </div>
      <Dropdown.Container
        position="center"
        isOpen={dropdownIsOpen}
        toggleDropdown={toggleDropdown}
        id="home-menu-layout"
      >
        <Dropdown.Trigger
          isOpen={dropdownIsOpen}
          toggleDropdown={toggleDropdown}
        >
          <Button fullWidth variant="outline">
            {timezone} (GMT{timezonesList[timezone]})
          </Button>
        </Dropdown.Trigger>
        <Dropdown.List fullWidth isOpen={dropdownIsOpen}>
          {Object.keys(timezonesList).map((timezone) => (
            <Dropdown.Item key={timezone} onClick={() => setTimezone(timezone)}>
              {timezone} (GMT{timezonesList[timezone]})
            </Dropdown.Item>
          ))}
        </Dropdown.List>
      </Dropdown.Container>
    </div>
  );
};

SettingsPersonalisationTimezone.displayName = 'SettingsPersonalisationTimezone';

export default SettingsPersonalisationTimezone;
