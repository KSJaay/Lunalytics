// import dependencies
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

// import local files
import Dropdown from '../../../ui/dropdown';
import useDropdown from '../../../../hooks/useDropdown';

const limits = [
  {
    value: '30 minutes',
    text: 'settings.modal.invite.expiry.minutes',
    count: 30,
  },
  { value: '1 hours', text: 'settings.modal.invite.expiry.hours', count: 1 },
  { value: '6 hours', text: 'settings.modal.invite.expiry.hours', count: 6 },
  { value: '12 hours', text: 'settings.modal.invite.expiry.hours', count: 12 },
  { value: '1 days', text: 'settings.modal.invite.expiry.days', count: 1 },
  { value: '7 days', text: 'settings.modal.invite.expiry.days', count: 7 },
  { value: null, text: 'common.never' },
];

const CreateInviteExpiry = ({
  setExpiryId,
  expiryId,
}: {
  setExpiryId: (id: string | null) => void;
  expiryId: string | null;
}) => {
  const { t } = useTranslation();
  const { dropdownIsOpen, toggleDropdown } = useDropdown();

  const selectedLimit = useMemo(() => {
    return (
      limits.find((limit) => limit.value === expiryId) ||
      limits[limits.length - 1]
    );
  }, [expiryId]);

  return (
    <>
      <label className="input-label">
        {t('settings.modal.invite.expiry.label')}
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
          {t(selectedLimit.text, { count: selectedLimit.count })}
        </Dropdown.Trigger>
        <Dropdown.List isOpen={dropdownIsOpen} fullWidth>
          {limits.map((limit) => (
            <Dropdown.Item
              key={limit.value}
              onClick={() => {
                setExpiryId(limit.value);
                toggleDropdown();
              }}
            >
              {t(limit.text, { count: limit.count })}
            </Dropdown.Item>
          ))}
        </Dropdown.List>
      </Dropdown.Container>
    </>
  );
};

CreateInviteExpiry.displayName = 'CreateInviteExpiry';

export default CreateInviteExpiry;
