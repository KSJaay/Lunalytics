// import dependencies
import { Button } from '@lunalytics/ui';
import { useTranslation } from 'react-i18next';

// import local files
import Dropdown from '../../ui/dropdown';
import useDropdown from '../../../hooks/useDropdown';

const times = {
  'HH:mm:ss': '23:59:59',
  'HH:mm': '23:59',
  'hh:mm': '11:59',
  'hh:mm A': '11:59 PM',
};

const SettingsPersonalisationTimeformat = ({
  timeformat,
  setTimeformat,
}: {
  timeformat: string;
  setTimeformat: (format: string) => void;
}) => {
  const { t } = useTranslation();
  const { dropdownIsOpen, toggleDropdown } = useDropdown();

  return (
    <div className="settings-personalisation-format">
      <div className="settings-subtitle">
        {t('settings.personalisation.timeFormat')}
      </div>
      <Dropdown.Container
        position="left"
        isOpen={dropdownIsOpen}
        toggleDropdown={toggleDropdown}
        id="home-menu-layout"
      >
        <Dropdown.Trigger
          isOpen={dropdownIsOpen}
          toggleDropdown={toggleDropdown}
        >
          <Button fullWidth variant="outline">
            {times[timeformat as keyof typeof times]}
          </Button>
        </Dropdown.Trigger>
        <Dropdown.List fullWidth isOpen={dropdownIsOpen}>
          {Object.keys(times).map((time) => (
            <Dropdown.Item
              key={time}
              onClick={() => setTimeformat(time)}
              showDot
              isSelected={time === timeformat}
            >
              {times[time as keyof typeof times]}
            </Dropdown.Item>
          ))}
        </Dropdown.List>
      </Dropdown.Container>
    </div>
  );
};

SettingsPersonalisationTimeformat.displayName =
  'SettingsPersonalisationTimeformat';

export default SettingsPersonalisationTimeformat;
