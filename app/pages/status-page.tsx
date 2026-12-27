// import styles
import '../styles/pages/status.scss';

// import dependencies
import { Button } from '@lunalytics/ui';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';
import { useEffect, useMemo, useState } from 'react';

// import local files
import Navigation from '../components/navigation';
import HomeStatusPageHeader from '../components/status/header';
import StatusConfigureContent from '../components/status/content';
import StatusPageList from '../components/status/list';
import StatusConfigurCreateModal from '../components/modal/status/configure';
import useStatusPageContext from '../context/status-page';
import { toJS } from 'mobx';
import { filterData } from '../../shared/utils/search';
import useScreenSize from '../hooks/useScreenSize';
import useStatusContext from '../context/status';
import useModalContext from '../context/modal';

const StatusPage = () => {
  const { openModal, closeModal } = useModalContext();
  const { allStatusPages, activeStatusPage, setActiveStatusPage } =
    useStatusContext();
  const { setData } = useStatusPageContext(false);
  const { resetFullStatusPage } = useStatusPageContext(true);
  const { t } = useTranslation();

  const [search, setSearch] = useState<string | null>(null);
  const [activePage, setActivePage] = useState('Appearance');
  const screenSize = useScreenSize();
  const isDesktop = useMemo(() => screenSize === 'desktop', [screenSize]);

  useEffect(() => {
    if (!activeStatusPage && isDesktop) {
      setActiveStatusPage(allStatusPages[0]?.statusId);
      setData(toJS(allStatusPages[0]));
    }

    if (activeStatusPage) {
      setData(toJS(activeStatusPage));
    }

    resetFullStatusPage();
  }, [allStatusPages, activeStatusPage, isDesktop]);

  const handleSearchUpdate = (search = '') => {
    setSearch(search.trim());
  };

  const statusPages = useMemo(() => {
    if (!search) return allStatusPages;

    return filterData(allStatusPages, search, ['statusUrl', 'settings.title']);
  }, [search, allStatusPages]);

  if (!isDesktop && activeStatusPage) {
    return (
      <div className="monitor-mobile-container">
        <HomeStatusPageHeader
          isMobile={!isDesktop}
          activePage={activePage}
          setActivePage={setActivePage}
        />
        <StatusConfigureContent currentTab={activePage} />
      </div>
    );
  }

  const content = isDesktop ? (
    <div>
      <div className="sc-page-content">
        <StatusConfigureContent currentTab={activePage} />
      </div>
    </div>
  ) : null;

  return (
    <Navigation
      activeUrl="/status-pages"
      handleSearchUpdate={handleSearchUpdate}
      leftChildren={<StatusPageList statusPages={statusPages} />}
      leftButton={
        <Button
          variant="flat"
          fullWidth
          onClick={() =>
            openModal(<StatusConfigurCreateModal closeModal={closeModal} />)
          }
        >
          {t('status.add')}
        </Button>
      }
      header={{
        props: { activePage, setActivePage },
        HeaderComponent: HomeStatusPageHeader,
      }}
    >
      {!activeStatusPage ? (
        <div className="monitor-none-exist">
          <div>{t('status.none_exist')}</div>
        </div>
      ) : (
        content
      )}
    </Navigation>
  );
};

StatusPage.displayName = 'StatusPage';

export default observer(StatusPage);
