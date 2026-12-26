import { Input } from '@lunalytics/ui';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';

// import local files
import useStatusPageContext from '../../../../context/status-page';

const StatusConfigureAppearanceBranding = () => {
  const { t } = useTranslation();
  const {
    settings: { logo, favicon },
    changeValues,
  } = useStatusPageContext();

  return (
    <div className="scb-container">
      <div>
        <Input
          title={t('status.configure.appearance.logo')}
          value={logo || ''}
          placeholder="/logo.svg"
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            changeValues({ logo: e.target.value })
          }
        />
      </div>
      <div>
        <Input
          title={t('status.configure.appearance.favicon')}
          value={favicon || ''}
          placeholder="/logo.svg"
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            changeValues({ favicon: e.target.value })
          }
        />
      </div>
    </div>
  );
};

StatusConfigureAppearanceBranding.displayName =
  'StatusConfigureAppearanceBranding';

export default observer(StatusConfigureAppearanceBranding);
