import './styles.scss';

// import dependencies
import { Button, Modal } from '@lunalytics/ui';

interface NavigationUpdateModalProps {
  closeModal: () => void;
  version: string | null;
}

const NavigationUpdateModal = ({
  closeModal,
  version,
}: NavigationUpdateModalProps) => {
  return (
    <Modal onClose={closeModal} size="sm" height="sm">
      <div className="navigation-update-container">
        <div className="navigation-update-title">
          New Update Available
        </div>

        <div className="navigation-update-content">
          <div className="navigation-update-image">
            <img src="/panda/book.png" />
          </div>
          <div className="navigation-update-description">
            Looking at the books here and it looks like we&#39;ve been cooking
            up update <span className="navigation-update-version">{version}</span> for
            you! Please have a read through our{' '}
            <a
              href="https://github.com/KSJaay/Lunalytics/releases"
              className="navigation-update-link"
              target="_blank"
              rel="noreferrer"
            >
              releases
            </a>{' '}
            to find out more about the update.
          </div>
        </div>

        <div className="navigation-update-button">
          <Button
            color="blue"
            variant="flat"
            onClick={() => {}}
            id="notification-create-button"
            as="a"
            href={`https://github.com/KSJaay/Lunalytics/releases/tag/${version}`}
            target="_blank"
            rel="noreferrer"
          >
            What&#39;s new?
          </Button>
        </div>
      </div>
    </Modal>
  );
};

NavigationUpdateModal.displayName = 'NavigationUpdateModal';

export default NavigationUpdateModal;
