// import type definitions
import type { ThemeProps } from '../../../../shared/types/context/user';

// import dependencies
import dayjs from 'dayjs';
import { observer } from 'mobx-react-lite';
import { Button, Input } from '@lunalytics/ui';
import { useTranslation } from 'react-i18next';

// import local files
import useUserContext from '../../../context/user';

const SettingsPersonalisationAppearance = ({
  dateformat,
  timeformat,
  theme,
}: {
  dateformat: string;
  timeformat: string;
  theme: ThemeProps;
}) => {
  const { t } = useTranslation();
  const {
    user: { displayName },
  } = useUserContext();

  const message =
    theme === 'dark'
      ? t('settings.personalisation.previewDark')
      : theme === 'light'
        ? t('settings.personalisation.previewLight')
        : t('settings.personalisation.previewSystem');

  return (
    <>
      <div className="settings-appearance-container">
        <div>
          <div className="settings-appearance-preview">
            <div className="settings-appearance-icon">
              {displayName?.charAt(0)?.toUpperCase()}
            </div>

            <div className="settings-appearance-info">
              <div className="settings-appearance-displayname">
                <div className="settings-appearance-name">
                  {displayName}
                </div>
                <div className="settings-appearance-time">
                  {dayjs(Date.now()).format(`${dateformat} ${timeformat}`)}
                </div>
              </div>
              <div>{t('settings.personalisation.previewDescription')}</div>
              <div>{message}</div>
            </div>
          </div>
        </div>

        <div className="settings-appearance-content">
          <div className="settings-appearance-input">
            <Input placeholder={t('common.message')} />
          </div>

          <Button color="primary">
            {t('settings.personalisation.editUser')}
          </Button>
        </div>
      </div>
    </>
  );
};

SettingsPersonalisationAppearance.displayName =
  'SettingsPersonalisationAppearance';

export default observer(SettingsPersonalisationAppearance);
