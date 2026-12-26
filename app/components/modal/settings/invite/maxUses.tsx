// import dependencies
import { useTranslation } from 'react-i18next';

// import local files
import Dropdown from '../../../ui/dropdown';
import useDropdown from '../../../../hooks/useDropdown';

const limits = [1, 5, 10, 25, 50, 100];

const CreateInviteMaxUses = ({
  setMaxUses,
  maxUses,
}: {
  setMaxUses: (id: number | null) => void;
  maxUses: number | null;
}) => {
  const { t } = useTranslation();
  const { dropdownIsOpen, toggleDropdown } = useDropdown();

  return (
    <>
      <label className="input-label">
        {t('settings.modal.invite.maxUses.label')}
      </label>
      <Dropdown.Container
        isOpen={dropdownIsOpen}
        toggleDropdown={toggleDropdown}
      >
        <Dropdown.Trigger
          asInput
          isOpen={dropdownIsOpen}
          toggleDropdown={toggleDropdown}
        >
          {!maxUses
            ? t('settings.modal.invite.maxUses.noLimit')
            : t('settings.modal.invite.maxUses.uses', { count: maxUses })}
        </Dropdown.Trigger>
        <Dropdown.List isOpen={dropdownIsOpen} fullWidth>
          <Dropdown.Item onClick={() => setMaxUses(null)}>
            {t('settings.modal.invite.maxUses.noLimit')}
          </Dropdown.Item>
          {limits.map((limit) => (
            <Dropdown.Item
              key={limit}
              onClick={() => {
                setMaxUses(limit);
                toggleDropdown();
              }}
            >
              {t('settings.modal.invite.maxUses.uses', { count: limit })}
            </Dropdown.Item>
          ))}
        </Dropdown.List>
      </Dropdown.Container>
    </>
  );
};

CreateInviteMaxUses.displayName = 'CreateInviteMaxUses';

export default CreateInviteMaxUses;
