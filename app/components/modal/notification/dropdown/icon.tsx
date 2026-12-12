import '../styles.scss';

const NotificationIcon = ({ name, icon }: { name: string; icon: string }) => {
  return (
    <div className="notification-modal-icon">
      <img src={`/notifications/${icon}`} className="notification-modal-icon-image" />
      <div>{name}</div>
    </div>
  );
};

NotificationIcon.displayName = 'NotificationIcon';

export default NotificationIcon;
