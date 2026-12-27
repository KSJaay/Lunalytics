import {
  MdLock,
  MdOutlineArrowBack,
  MdOutlineArrowForward,
} from 'react-icons/md';
import { useMemo } from 'react';
import { Button } from '@lunalytics/ui';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';
import { IoReloadSharp } from 'react-icons/io5';
import type { ContextStatusProps } from '../../../shared/types/context/status';

import ActionBar from '../ui/actionBar';
import useStatusContext from '../../context/status';
import StatusConfigureLayout from './configure/layout';
import StatusConfigurePreview from './configure/preview';
import StatusConfigureSettings from './configure/settings';
import useStatusPageContext from '../../context/status-page';
import StatusConfigureAppearance from './configure/appearance';
import handleCreateOrEditStatusPage from '../../handlers/status/configure/create';

const StatusConfigureContent = ({
  currentTab,
  showActionBar = true,
  isModal = false,
}: {
  currentTab: string;
  showActionBar?: boolean;
  isModal?: boolean;
}) => {
  const { t } = useTranslation();
  const { addStatusPage, activeStatusPage: statusPage } = useStatusContext();

  const { resetStatusPage, settings, layoutItems } =
    useStatusPageContext(isModal);

  const showSaveActionBar = useMemo(() => {
    return (
      Boolean(statusPage) &&
      JSON.stringify({
        settings,
        layout: layoutItems.map((item) => {
          delete item.isMinimized;
          return item;
        }),
      }) !==
        JSON.stringify({
          settings: statusPage?.settings,
          layout: statusPage?.layout,
        })
    );
  }, [
    JSON.stringify(settings),
    JSON.stringify(layoutItems),
    JSON.stringify(statusPage),
  ]);

  const handleUpdate = async (data: ContextStatusProps) => {
    addStatusPage(data);
    resetStatusPage(data.settings, data.layout);
  };

  return (
    <>
      <div className="sc-account-container" id="sc-account-container">
        <div className="sc-content">
          {currentTab === 'Appearance' ? (
            <StatusConfigureAppearance isModal={isModal} />
          ) : null}
          {currentTab === 'Settings' ? (
            <StatusConfigureSettings isModal={isModal} />
          ) : null}
          {currentTab === 'Layout' ? (
            <StatusConfigureLayout isModal={isModal} />
          ) : null}
        </div>
        {currentTab === 'Preview' ? (
          <div className="sppw-container">
            <div className="sppw">
              <div className="sppw-header">
                <div></div>
                <div></div>
                <div></div>
              </div>
              <div className="sppw-navbar">
                <div className="sppw-navbar-item">
                  <MdOutlineArrowBack />
                </div>
                <div className="sppw-navbar-item">
                  <MdOutlineArrowForward />
                </div>
                <div className="sppw-navbar-item">
                  <IoReloadSharp />
                </div>
                <div className="sppw-navbar-search">
                  <MdLock />
                  <div>{window.location.href}</div>
                </div>
              </div>
              <div className="sppw-content">
                <div className="status-page-preview-content">
                  <StatusConfigurePreview isModal={isModal} />
                </div>
              </div>
            </div>{' '}
          </div>
        ) : null}
      </div>

      {showActionBar && showSaveActionBar && statusPage ? (
        <ActionBar
          position="bottom"
          variant="floating"
          show={showSaveActionBar}
        >
          <div className="status-action-bar-container">
            <div className="title">{t('common.unsavedChanges')}</div>
            <div className="buttons">
              <Button
                color="red"
                variant="flat"
                onClick={() => {
                  resetStatusPage(statusPage.settings, statusPage.layout);
                }}
              >
                {t('common.cancel')}
              </Button>
              <Button
                color="green"
                variant="flat"
                onClick={() => {
                  handleCreateOrEditStatusPage(
                    settings,
                    layoutItems,
                    handleUpdate,
                    true,
                    statusPage.statusId
                  );
                }}
              >
                {t('common.save')}
              </Button>
            </div>
          </div>
        </ActionBar>
      ) : null}
    </>
  );
};

export default observer(StatusConfigureContent);
