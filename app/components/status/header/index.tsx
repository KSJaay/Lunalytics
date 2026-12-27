// import dependencies
import { toast } from 'react-toastify';
import { LuInfo } from 'react-icons/lu';
import { observer } from 'mobx-react-lite';
import { FaTrashCan } from 'react-icons/fa6';
import { IoArrowBack } from 'react-icons/io5';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { TbLayoutFilled } from 'react-icons/tb';
import { FaCog, FaPalette, FaRegEye } from 'react-icons/fa';

// import local files
import useCurrentUrl from '../../../hooks/useCurrentUrl';
import StatusDeleteModal from '../../modal/status/delete';
import { createPostRequest } from '../../../services/axios';
import { MemberPermissionBits } from '../../../../shared/permissions/bitFlags';
import useMemberContext from '../../../context/member';
import useStatusContext from '../../../context/status';
import useModalContext from '../../../context/modal';

const menuOptions = [
  { id: 'Appearance', label: 'status.tabs.appearance', Icon: FaPalette },
  { id: 'Settings', label: 'status.tabs.settings', Icon: FaCog },
  { id: 'Layout', label: 'status.tabs.layout', Icon: TbLayoutFilled },
  { id: 'Preview', label: 'status.tabs.preview', Icon: FaRegEye },
];

interface HomeStatusPageHeaderProps {
  isMobile?: boolean;
  isInfoOpen?: boolean;
  setIsInfoOpen?: (isOpen: boolean) => void;
  rightChildren?: React.ReactNode;
  activePage: string;
  setActivePage: (page: string) => void;
}

const HomeStatusPageHeader = ({
  isInfoOpen = false,
  setIsInfoOpen,
  rightChildren,
  activePage,
  setActivePage,
  isMobile = false,
}: HomeStatusPageHeaderProps) => {
  const { openModal, closeModal } = useModalContext();

  const {
    deleteStatusPage,
    activeStatusPage: statusPage,
    setActiveStatusPage,
  } = useStatusContext();

  const navigate = useNavigate();
  const { t } = useTranslation();

  const baseUrl = useCurrentUrl();

  const { member } = useMemberContext();

  const isEditor = member?.role.hasPermission(
    MemberPermissionBits.MANAGE_STATUS_PAGES
  );

  const statusPageUrl =
    statusPage?.statusUrl === 'default'
      ? baseUrl
      : `${baseUrl}/status/${statusPage?.statusUrl}`;

  const handleDelete = async () => {
    try {
      const statusPageId = statusPage?.statusId;

      if (!statusPageId) return;

      await createPostRequest('/api/status-pages/delete', { statusPageId });
      setActiveStatusPage(null);

      deleteStatusPage(statusPageId);
      toast.success(t('status.deleted'));
      navigate('/status-pages');
    } catch (error) {
      console.log(error);
      closeModal();
      toast.error(t('common.error.somethingWentWrong'));
    }
  };

  if (!statusPage) {
    return (
      <div className="navigation-header-content">
        <div className="navigation-header-title">
          <div>{t('common.status')}</div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="navigation-header-content navigation-header-content-borderless">
        {isMobile ? (
          <div
            className="navigation-header-back"
            onClick={() => setActiveStatusPage('mobile-reset')}
          >
            <IoArrowBack size={24} />
          </div>
        ) : null}
        <div className="navigation-header-title">
          <div>
            {t('status.headerTitle', {
              title: statusPage?.settings?.title || 'Lunalytics',
            })}
          </div>
          {statusPage?.statusUrl ? (
            <div className="navigation-header-subtitle">
              <a href={statusPageUrl} target="_blank" rel="noreferrer">
                {statusPageUrl}
              </a>
            </div>
          ) : null}
        </div>
        <div className="navigation-header-buttons">
          {isEditor ? (
            <div
              id="status-page-header-delete-button"
              onClick={() =>
                openModal(
                  <StatusDeleteModal
                    title={statusPage?.settings?.title || 'Lunalytics'}
                    closeModal={closeModal}
                    deleteStatusPage={handleDelete}
                  />
                )
              }
            >
              <FaTrashCan className="navigation-header-action-icon" />
            </div>
          ) : null}
          {rightChildren ? (
            <div
              id="status-page-header-info-button"
              onClick={() => setIsInfoOpen?.(!isInfoOpen)}
            >
              <LuInfo size={20} />
            </div>
          ) : null}
        </div>
      </div>

      <div className="smc-options">
        {menuOptions.map(({ id, label, Icon }) => {
          const isActive = activePage === id;

          return (
            <div
              id={`status-page-menu-${id.toLowerCase()}-tab`}
              key={id}
              className={`smc-options-item${isActive ? ' active' : ''}`}
              onClick={() => setActivePage(id)}
            >
              <div className="smc-options-item-icon">
                <Icon />
              </div>
              <div>{t(label)}</div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default observer(HomeStatusPageHeader);
