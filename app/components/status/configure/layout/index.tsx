import './styles.scss';

// import dependencies
import { useEffect } from 'react';
import { Button } from '@lunalytics/ui';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';

// import local files
import StatusConfigureLayoutHeader from './header';
import StatusConfigureLayoutStatus from './status';
import StatusConfigureLayoutUptime from './uptime';
import StatusConfigureLayoutMetrics from './metrics';
import StatusConfigureLayoutHistory from './history';
import StatusConfigureLayoutIncidents from './incidents';
import StatusConfigureLayoutCustomHTML from './customHTML';
import StatusConfigureLayoutCustomCSS from './customCSS';
import StatusConfigureAddModal from '../../../modal/status/configure/add';
import StatusConfigureReorderModal from '../../../modal/status/configure/reorder';
import useStatusPageContext from '../../../../context/status-page';
import useModalContext from '../../../../context/modal';

const StatusConfigureLayout = ({ isModal }: { isModal: boolean }) => {
  const { t } = useTranslation();
  const {
    settings: {
      font = 'Montserrat',
      theme = 'Auto',
      headerBackground = '#171a1c',
      background = '#171a1c',
      textColor = '#f3f6fb',
      highlight = '#17c964',
    },
    layoutItems,
    createComponent,
    reorderBlocks,
  } = useStatusPageContext(isModal);
  const { openModal, closeModal } = useModalContext();

  function injectStylesheet(id: string, content = '') {
    let styleSheet = document.getElementById(id);

    if (!styleSheet) {
      styleSheet = document.createElement('style');
      styleSheet.id = id;
      document.head.appendChild(styleSheet);
    }

    styleSheet.textContent = content.replace(/\n/g, '');
  }

  useEffect(() => {
    const styles = [
      `--status-font: ${font}`,
      `--status-theme: ${theme}`,
      `--status-header-background: ${headerBackground}`,
      `--status-background: ${background}`,
      `--status-text-color: ${textColor}`,
      `--status-highlight-color: ${highlight}`,
    ].join(';');

    injectStylesheet('status-configure-layout', `:root {${styles}}`);
  }, [font, theme, headerBackground, background, textColor, highlight]);

  return (
    <>
      {layoutItems.map((item) => {
        switch (item.type) {
          case 'header':
            return (
              <StatusConfigureLayoutHeader
                key={item.id}
                componentId={item.id}
                isModal={isModal}
              />
            );
          case 'status':
            return (
              <StatusConfigureLayoutStatus
                key={item.id}
                componentId={item.id}
                isModal={isModal}
              />
            );
          case 'incidents':
            return (
              <StatusConfigureLayoutIncidents
                key={item.id}
                componentId={item.id}
                isModal={isModal}
              />
            );
          case 'uptime':
            return (
              <StatusConfigureLayoutUptime
                key={item.id}
                componentId={item.id}
                isModal={isModal}
              />
            );
          case 'metrics':
            return (
              <StatusConfigureLayoutMetrics
                key={item.id}
                componentId={item.id}
                isModal={isModal}
              />
            );
          case 'history':
            return (
              <StatusConfigureLayoutHistory
                key={item.id}
                componentId={item.id}
                isModal={isModal}
              />
            );
          case 'customHTML':
            return (
              <StatusConfigureLayoutCustomHTML
                key={item.id}
                componentId={item.id}
                isModal={isModal}
              />
            );
          case 'customCSS':
            return (
              <StatusConfigureLayoutCustomCSS
                key={item.id}
                componentId={item.id}
                isModal={isModal}
              />
            );
        }
      })}

      {!isModal ? (
        <div className="scl-actions">
          <Button
            id="status-configure-layout-reorder-button"
            fullWidth
            color="gray"
            onClick={() => {
              openModal(
                <StatusConfigureReorderModal
                  layout={layoutItems}
                  closeModal={closeModal}
                  reorderBlocks={reorderBlocks}
                />
              );
            }}
          >
            {t('status.configure.layout.reorderBlocks')}
          </Button>

          <Button
            id="status-configure-layout-add-component-button"
            fullWidth
            outline="primary"
            onClick={() => {
              openModal(
                <StatusConfigureAddModal
                  closeModal={closeModal}
                  createComponent={createComponent}
                />
              );
            }}
          >
            {t('status.configure.layout.addNewBlock')}
          </Button>
        </div>
      ) : null}
    </>
  );
};

StatusConfigureLayout.displayName = 'StatusConfigureLayout';

export default observer(StatusConfigureLayout);
