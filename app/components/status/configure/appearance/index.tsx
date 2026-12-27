import './styles.scss';

import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';

// import local files
import Tabs from '../../../ui/tabs';
import StatusConfigureAppearanceFont from './fonts';
import StatusConfigureAppearanceColors from './color';
import StatusConfigureAppearanceBranding from './branding';
import useStatusPageContext from '../../../../context/status-page';

const StatusConfigureAppearance = ({
  isModal = false,
}: {
  isModal?: boolean;
}) => {
  const { t } = useTranslation();
  const {
    settings: { theme = 'Auto' },
    changeValues,
  } = useStatusPageContext(isModal);

  return (
    <div className="scc-block">
      <div>
        <div className="scc-title">
          {t('status.configure.appearance.title')}
        </div>
        <div className="scc-description">
          {t('status.configure.appearance.description')}
        </div>
      </div>

      <StatusConfigureAppearanceColors />
      <StatusConfigureAppearanceFont />
      <StatusConfigureAppearanceBranding />

      <Tabs
        label={t('status.configure.appearance.theme')}
        options={['Auto', 'Light', 'Dark']}
        onChange={(value) => changeValues({ theme: value })}
        activeOption={theme}
      />
    </div>
  );
};

StatusConfigureAppearance.displayName = 'StatusConfigureAppearance';

export default observer(StatusConfigureAppearance);
