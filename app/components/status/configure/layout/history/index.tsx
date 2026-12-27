import './styles.scss';

// import dependencies
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';

// import local files
import { FaTrashCan } from '../../../../icons';
import StatusConfigureLayoutHistoryList from './list';
import useStatusPageContext from '../../../../../context/status-page';

const StatusConfigureLayoutHistory = ({
  componentId,
  incidents = [],
  isModal,
}: {
  componentId: string;
  incidents?: Array<any>;
  isModal: boolean;
}) => {
  const { t } = useTranslation();
  const { removeComponent } = useStatusPageContext(isModal);

  return (
    <div className="scc-block">
      <div className="scc-title">
        {t('status.configure.layout.history.title')}
      </div>
      <div className="scc-description">
        {t('status.configure.layout.history.description')}
      </div>

      <div className="scl-menu">
        <div className="scl-bin" onClick={() => removeComponent(componentId)}>
          <FaTrashCan />
        </div>
      </div>

      <div className="sclh-content">
        <StatusConfigureLayoutHistoryList incidents={incidents} size={3} />
      </div>
    </div>
  );
};

StatusConfigureLayoutHistory.displayName = 'StatusConfigureLayoutHistory';

export default observer(StatusConfigureLayoutHistory);
