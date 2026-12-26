import '../../../styles/pages/settings.scss';
import './styles.scss';

import { useEffect, useMemo, useState } from 'react';
import { IoMdClose } from 'react-icons/io';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';

import MenuSidePanel from './sidePanel';
import { IoArrowBack } from 'react-icons/io5';
import useModalContext from '../../../context/modal';
import SettingsLogout from '../../navigation/left/settings/logout';

const Menu = observer(
  ({
    items = [],
  }: {
    items: Array<{
      title: string;
      items: Array<{
        id: string;
        title: string;
        component?: React.FC;
        isModal?: boolean;
      }>;
    }>;
  }) => {
    const { t } = useTranslation();
    const { closeSettings, openModal } = useModalContext();
    const [activeItemId, setActiveItemId] = useState<string | null>(null);
    const [isMobileWindow, setIsMobileWindow] = useState<boolean>(false);

    useEffect(() => {
      const handleResize = () => {
        setIsMobileWindow((prev) => {
          const isMobile = window.innerWidth < 1024;
          if (!prev && isMobile) {
            setActiveItemId(null);
          }
          return isMobile;
        });
      };

      handleResize();
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }, []);

    const backButton = () => setActiveItemId(null);

    const activeItem = useMemo(() => {
      if (isMobileWindow && !activeItemId) {
        return null;
      }

      const flatItems = items.flatMap((section) => section.items);
      return flatItems.find((i) => i.id === activeItemId) || flatItems[0];
    }, [activeItemId, items, isMobileWindow]);

    const ActiveComponent =
      activeItem?.component || (() => <div>{t('ui.menu.selectAnItem')}</div>);

    if (activeItem && activeItem.isModal) {
      return openModal(<SettingsLogout />);
    }

    return (
      <div className="menu">
        <div className="menu-container">
          <div className="menu-content">
            {isMobileWindow && activeItem ? null : (
              <MenuSidePanel
                items={items}
                activeItemId={activeItem?.id}
                onItemClick={(id) => setActiveItemId(id)}
                isMobile={isMobileWindow}
                activeItemTitle={activeItem?.title}
                closeSettings={closeSettings}
              />
            )}
            <div
              className={`menu-main-content ${isMobileWindow && !activeItem ? 'hidden' : 'visible'}`}
            >
              <div className="menu-main-header">
                {isMobileWindow ? (
                  <div onClick={backButton} className="menu-main-header-button">
                    <IoArrowBack size={20} />
                  </div>
                ) : null}
                {activeItem?.title || t('ui.menu.selectAnItem')}
                <div onClick={closeSettings} className="menu-main-header-button">
                  <IoMdClose size={20} />
                </div>
              </div>

              <div className="menu-main-body">
                <ActiveComponent />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

export default Menu;
