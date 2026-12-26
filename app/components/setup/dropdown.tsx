// import dependencies
import { useTranslation } from 'react-i18next';

// import local files
import useDropdown from '../../hooks/useDropdown';
import useSetupFormContext from '../../hooks/useSetup';
import Dropdown from '../ui/dropdown';

interface SetupDropdownProps {
  id: string;
  options: Record<string, any>;
  label?: string;
}

const SetupDropdown = ({
  id,
  options,
  label,
}: SetupDropdownProps) => {
  const { t } = useTranslation();
  const { handleInput, inputs } = useSetupFormContext();
  const { dropdownIsOpen, toggleDropdown } = useDropdown(false, 'Automatic');
  const value = inputs[id] || 'automatic';

  return (
    <>
      <label className="input-label">
        {label ? t(label) : t('setup.dropdown.label')}
      </label>
      <Dropdown.Container
        position="center"
        isOpen={dropdownIsOpen}
        toggleDropdown={toggleDropdown}
        id={`setup-dropdown-${id}`}
      >
        <Dropdown.Trigger
          isOpen={dropdownIsOpen}
          toggleDropdown={toggleDropdown}
          asInput
        >
          {value?.charAt(0)?.toUpperCase() + value?.slice(1) ||
            t('setup.dropdown.placeholder')}
        </Dropdown.Trigger>

        <Dropdown.List isOpen={dropdownIsOpen} fullWidth>
          {Object.values(options).map((item) => (
            <Dropdown.Item
              showDot
              key={item}
              dotColor="primary"
              isSelected={value === item}
              onClick={() => {
                handleInput({ target: { id, value: item } });
                toggleDropdown();
              }}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </Dropdown.Item>
          ))}
        </Dropdown.List>
      </Dropdown.Container>
    </>
  );
};

SetupDropdown.displayName = 'SetupDropdown';

export default SetupDropdown;
