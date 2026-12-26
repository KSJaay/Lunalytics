// import type definitions
import type {
  NotificationPlatforms,
  NotificationProps,
} from '../../../../../shared/types/notifications';

// import dependencies
import { useTranslation } from 'react-i18next';

// import local files
import NotificationIcon from './icon';
import Dropdown from '../../../ui/dropdown';
import useDropdown from '../../../../hooks/useDropdown';
import notificationsIcons from '../../../../constant/notifications.json';

interface NotificationModalPlatformProps {
  isEdit?: boolean;
  setPlatform: (platform: {
    key: keyof NotificationProps;
    value: string;
  }) => void;
  platform: NotificationPlatforms;
}

const NotificationModalPlatform = ({
  isEdit,
  setPlatform,
  platform,
}: NotificationModalPlatformProps) => {
  const { dropdownIsOpen, toggleDropdown } = useDropdown();
  const { t } = useTranslation();

  return (
    <>
      <label className="input-label">
        {t('notification.notificationType')}
      </label>
      {isEdit && (
        <Dropdown.Trigger asInput isOpen={dropdownIsOpen}>
          <NotificationIcon
            name={notificationsIcons[platform].name}
            icon={notificationsIcons[platform].icon}
          />
        </Dropdown.Trigger>
      )}
      {!isEdit && (
        <Dropdown.Container
          position="right"
          isOpen={dropdownIsOpen}
          toggleDropdown={toggleDropdown}
          id="home-menu-layout"
        >
          <Dropdown.Trigger
            isOpen={dropdownIsOpen}
            toggleDropdown={toggleDropdown}
            asInput
            id="notification-type-dropdown"
          >
            <NotificationIcon
              name={notificationsIcons[platform].name}
              icon={notificationsIcons[platform].icon}
            />
          </Dropdown.Trigger>
          <Dropdown.List isOpen={dropdownIsOpen} fullWidth>
            {Object.values(notificationsIcons).map((notification) => (
              <Dropdown.Item
                onClick={() => {
                  setPlatform({ key: 'platform', value: notification.id });
                  toggleDropdown();
                }}
                key={notification.id}
                id={`notification-type-${notification.id}`}
              >
                <img
                  src={`/notifications/${notification.icon}`}
                  className="notification-modal-platform-icon"
                />
                <div>{notification.name}</div>
              </Dropdown.Item>
            ))}
          </Dropdown.List>
        </Dropdown.Container>
      )}
    </>
  );
};

NotificationModalPlatform.displayName = 'NotificationModalPlatform';

export default NotificationModalPlatform;
