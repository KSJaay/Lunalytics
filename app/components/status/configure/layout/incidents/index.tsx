import './styles.scss';

// import dependencies
import { useMemo } from 'react';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';
import { FiMinimize, FiMaximize } from 'react-icons/fi';

// import local files
import Tabs from '../../../../ui/tabs';
import { FaTrashCan } from '../../../../icons';
import StatusIncidentBasic from './design/basic';
import StatusIncidentPretty from './design/pretty';
import StatusIncidentSimple from './design/simple';
import { defaultIncidents } from '../../../../../constant/status';
import {
  statusDesign,
  statusSizes,
} from '../../../../../../shared/constants/status';
import { affectTextIds } from '../../../../../../shared/constants/incident';
import useStatusPageContext from '../../../../../context/status-page';

const StatusConfigureLayoutIncidents = ({
  componentId,
}: {
  componentId: string;
}) => {
  const { t } = useTranslation();
  const { setComponentValue, getComponent, removeComponent, layoutItems } =
    useStatusPageContext();

  const component = useMemo(
    () => getComponent(componentId),
    [componentId, JSON.stringify(layoutItems)]
  );

  if (!component || component.type !== 'incidents') {
    return null;
  }

  const { design, size, status, titleSize, isMinimized } = component;

  const sampleIncidents = defaultIncidents.map((incident) => ({
    ...incident,
    message: t(incident.message),
  }));

  return (
    <>
      <div className="scc-block">
        <div>
          <div className="scc-title">{t('common.incidents')}</div>
          <div className="scc-description">
            {t('status.configure.layout.incidents.description')}
          </div>
        </div>

        <div className="scl-menu">
          <div
            className="scl-minimize"
            onClick={() =>
              setComponentValue(componentId, 'isMinimized', !isMinimized)
            }
          >
            {isMinimized ? (
              <FiMaximize />
            ) : (
              <FiMinimize />
            )}
          </div>

          <div className="scl-bin" onClick={() => removeComponent(componentId)}>
            <FaTrashCan />
          </div>
        </div>

        {design === 'Minimal' ? (
          <StatusIncidentBasic status={status} incidents={sampleIncidents} />
        ) : null}

        {design === 'Simple' ? (
          <StatusIncidentSimple
            size={size}
            status={status}
            titleSize={titleSize}
            incidents={sampleIncidents}
            title={t('status.configure.layout.incidents.sampleTitle')}
          />
        ) : null}

        {design === 'Pretty' ? (
          <StatusIncidentPretty
            size={size}
            status={status}
            titleSize={titleSize}
            incidents={sampleIncidents}
            title={t('status.configure.layout.incidents.sampleTitle')}
          />
        ) : null}

        {!isMinimized && (
          <div className="status-configure-incidents-options">
            <div className="scl-options-column">
              <Tabs
                label={t('status.configure.shared.incidentColor')}
                id="incidents-color"
                options={affectTextIds}
                activeOption={status}
                onChange={(value) =>
                  setComponentValue(componentId, 'status', value)
                }
                shortDescription={t('status.configure.shared.testingOnly')}
              />
              <Tabs
                label={t('status.configure.shared.bannerSize')}
                id="incidents-banner-size"
                options={statusSizes}
                activeOption={size}
                onChange={(value) =>
                  setComponentValue(componentId, 'size', value)
                }
                shortDescription={t(
                  'status.configure.shared.bannerSizeDescription'
                )}
              />
            </div>
            <div className="scl-options-column">
              <Tabs
                label={t('status.configure.shared.titleSize')}
                id="incidents-title-size"
                options={statusSizes}
                activeOption={titleSize}
                onChange={(value) =>
                  setComponentValue(componentId, 'titleSize', value)
                }
                shortDescription={t(
                  'status.configure.shared.bannerSizeDescription'
                )}
              />
              <Tabs
                label={t('status.configure.shared.design')}
                id="incidents-design"
                options={statusDesign}
                activeOption={design}
                onChange={(value) =>
                  setComponentValue(componentId, 'design', value)
                }
                shortDescription={t(
                  'status.configure.shared.designDescription'
                )}
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
};

StatusConfigureLayoutIncidents.displayName = 'StatusConfigureLayoutIncidents';

export default observer(StatusConfigureLayoutIncidents);
