import './styles.scss';

// import dependencies
import { useEffect } from 'react';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';
import DOMPurify from 'dompurify';

// import local files
import StatusFooter from './footer';
import StatusPageHeader from './header';
import StatusPageStatus from './status';
import StatusPageUptime from './uptime';
import StatusPageMetrics from './metrics';
import StatusPageIncident from './incident';
import useGlobalContext from '../../../../context/global';
import { defaultIncidents } from '../../../../constant/status';
import useStatusPageContext from '../../../../context/status-page';
import StatusConfigureLayoutHistoryList from '../layout/history/list';

const StatusConfigurePreview = ({ isModal = false }: { isModal?: boolean }) => {
  const { t } = useTranslation();
  const {
    settings: {
      font = 'Montserrat',
      theme = 'Auto',
      headerBackground = '#171a1c',
      background = '#171a1c',
      textColor = '#f3f6fb',
      highlight = '#17c964',
      homepageUrl = '/',
      logo = '/logo.svg',
      title: titleText = 'Lunalytics',
    },
    layoutItems,
  } = useStatusPageContext(isModal);

  const { allMonitors, getMonitor } = useGlobalContext();

  const sampleIncidents = defaultIncidents.map((incident) => ({
    ...incident,
    message: t(incident.message),
  }));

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

    const statusPreviewContainer = document.getElementById(
      'sc-account-container'
    );

    if (statusPreviewContainer) {
      statusPreviewContainer.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    }
  }, [font, theme, headerBackground, background, textColor, highlight]);

  return (
    <>
      {layoutItems.map((item) => {
        switch (item.type) {
          case 'header': {
            return (
              <StatusPageHeader
                key={item.id}
                title={item.title}
                status={item.status}
                homepageUrl={homepageUrl}
                logo={logo}
                titleText={titleText}
              />
            );
          }
          case 'status': {
            return (
              <StatusPageStatus
                key={item.id}
                icon={item.icon}
                design={item.design}
                size={item.size}
                status={item.status}
                titleSize={item.titleSize}
              />
            );
          }
          case 'incidents': {
            return (
              <StatusPageIncident
                key={item.id}
                incidents={sampleIncidents}
                design={item.design}
                status={item.status}
                size={item.size}
                titleSize={item.titleSize}
              />
            );
          }
          case 'uptime': {
            const allMonitors = item.monitors.flatMap((monitorId) => {
              const monitor = getMonitor(monitorId);
              return monitor ? [{ ...monitor, status: item.status }] : [];
            });

            return (
              <StatusPageUptime
                key={item.id}
                monitors={allMonitors}
                graphType={item.graphType}
                statusIndicator={item.statusIndicator}
                title={item.title}
              />
            );
          }
          case 'metrics': {
            const monitorList = item.autoAdd
              ? allMonitors
              : item.monitors.flatMap((monitorSettings) => {
                  const monitor = getMonitor(monitorSettings.id);
                  return monitor
                    ? [
                        {
                          ...monitor,
                          ...monitorSettings,
                          monitorId: monitorSettings.id,
                        },
                      ]
                    : [];
                });

            return (
              <StatusPageMetrics
                key={item.id}
                monitors={monitorList}
                title={item.title}
                graphType={item.graphType}
                showPing={item.data.showPing}
                showName={item.data.showName}
                heartbeats={{}}
              />
            );
          }
          case 'history': {
            return <StatusConfigureLayoutHistoryList key={item.id} size={15} />;
          }
          case 'customHTML':
            return (
              <div
                key={item.id}
                dangerouslySetInnerHTML={{
                  __html: DOMPurify.sanitize(item.content),
                }}
              ></div>
            );
          case 'customCSS':
            injectStylesheet(item.id, item.content);
            return null;
          default:
            return null;
        }
      })}

      <StatusFooter />
    </>
  );
};

StatusConfigurePreview.displayName = 'StatusConfigurePreview';

export default observer(StatusConfigurePreview);
