import './styles.scss';

// import dependencies
import { createSwapy } from 'swapy';
import { useEffect, useMemo, useRef } from 'react';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';
import { FiMinimize, FiMaximize } from 'react-icons/fi';

// import local files
import StatusConfigureLayoutHeaderLogo from './logo';
import StatusConfigureLayoutHeaderStatus from './status';
import { FaTrashCan } from '../../../../icons';
import StatusConfigureLayoutHeaderStatusOptions from './statusOptions';
import StatusConfigureLayoutHeaderLogoOptions from './logoOptions';
import useStatusPageContext from '../../../../../context/status-page';

const StatusConfigureLayoutHeader = ({
  componentId,
  isModal,
}: {
  componentId: string;
  isModal: boolean;
}) => {
  const { t } = useTranslation();
  const container = useRef<HTMLDivElement | null>(null);

  const { getComponent, removeComponent, setComponentValue, layoutItems } =
    useStatusPageContext(isModal);

  const component = useMemo(
    () => getComponent(componentId),
    [componentId, JSON.stringify(layoutItems)]
  );

  useEffect(() => {
    if (!container.current) {
      return;
    }

    const swapy = createSwapy(container.current);
    swapy.onSwap((event) => {
      const currentComponent = getComponent(componentId);
      if (!currentComponent || currentComponent.type !== 'header') {
        return;
      }

      event.newSlotItemMap.asArray.forEach(({ slot, item }) => {
        if (item === 'title' || item === 'status') {
          setComponentValue(componentId, item, { position: slot });
        }
      });
    });

    return () => {
      swapy.destroy();
    };
  }, [componentId, getComponent, setComponentValue]);

  if (!component || component.type !== 'header') {
    return null;
  }

  const { isMinimized } = component;

  return (
    <>
      <div className="scc-block">
        <div className="scc-title">
          {t('status.configure.layout.header.title')}
        </div>

        <div className="scl-menu">
          <div
            className="scl-minimize"
            onClick={() =>
              setComponentValue(componentId, 'isMinimized', !isMinimized)
            }
          >
            {isMinimized ? <FiMaximize /> : <FiMinimize />}
          </div>

          <div className="scl-bin" onClick={() => removeComponent(componentId)}>
            <FaTrashCan />
          </div>
        </div>

        <div className="sclh-content" ref={container}>
          <div className="sclh-item" data-swapy-slot="Left">
            <StatusConfigureLayoutHeaderLogo
              componentId={componentId}
              isModal={isModal}
            />
          </div>
          <div className="sclh-item" data-swapy-slot="Center"></div>
          <div className="sclh-item" data-swapy-slot="Right">
            <StatusConfigureLayoutHeaderStatus
              componentId={componentId}
              isModal={isModal}
            />
          </div>
        </div>

        {!isMinimized && (
          <div className="sclh-options">
            <StatusConfigureLayoutHeaderLogoOptions
              componentId={componentId}
              isModal={isModal}
            />
            <StatusConfigureLayoutHeaderStatusOptions
              componentId={componentId}
              isModal={isModal}
            />
          </div>
        )}
      </div>
    </>
  );
};

StatusConfigureLayoutHeader.displayName = 'StatusConfigureLayoutHeader';

export default observer(StatusConfigureLayoutHeader);
