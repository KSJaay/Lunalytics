// import dependencies
import { useMemo } from 'react';
import { Textarea } from '@lunalytics/ui';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';
import { FiMaximize, FiMinimize } from 'react-icons/fi';

// import local files
import { FaTrashCan } from '../../../icons';
import useStatusPageContext from '../../../../context/status-page';

const StatusConfigureLayoutCustomHTML = ({
  componentId,
  isModal,
}: {
  componentId: string;
  isModal: boolean;
}) => {
  const { t } = useTranslation();
  const { getComponent, setComponentValue, removeComponent, layoutItems } =
    useStatusPageContext(isModal);

  const { isMinimized, data } = useMemo(
    () => getComponent(componentId),
    [componentId, JSON.stringify(layoutItems)]
  );

  return (
    <>
      <div className="scc-block">
        <div className="scc-title">
          {t('status.configure.layout.customHTML.title')}
        </div>
        <div className="scc-description">
          {t('status.configure.layout.customHTML.description')}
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

        {!isMinimized && (
          <div className="sclh-content">
            <Textarea
              rows={15}
              onChange={(event: React.ChangeEvent<HTMLTextAreaElement>) => {
                setComponentValue(componentId, 'content', event.target.value);
              }}
              value={data}
            />
          </div>
        )}
      </div>
    </>
  );
};

StatusConfigureLayoutCustomHTML.displayName = 'StatusConfigureLayoutCustomHTML';

export default observer(StatusConfigureLayoutCustomHTML);
