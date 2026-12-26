// import type definitions
import type { ThemeProps } from '../../../../shared/types/context/user';

// import dependencies
import { Tooltip } from '@lunalytics/ui';
import { useTranslation } from 'react-i18next';

// import local files
import { FaCircleCheck, LiaSyncSolid } from '../../icons';

const SettingsPersonalisationTheme = ({
  theme,
  setTheme,
}: {
  theme: ThemeProps;
  setTheme: (theme: ThemeProps) => void;
}) => {
  const { t } = useTranslation();

  return (
    <>
      <div className="settings-subtitle">
        {t('settings.personalisation.theme')}
      </div>

      <div className="settings-personalisation-options">
        <Tooltip text={t('settings.personalisation.themeLight')} color="gray">
          <div
            className={
              theme === 'light'
                ? 'settings-theme settings-theme--active settings-theme-light'
                : 'settings-theme settings-theme-light'
            }
            onClick={() => setTheme('light')}
          >
            {theme === 'light' && (
              <div className="settings-theme-icon">
                <FaCircleCheck />
              </div>
            )}
          </div>
        </Tooltip>
        <Tooltip text={t('settings.personalisation.themeDark')} color="gray">
          <div
            className={
              theme === 'dark'
                ? 'settings-theme settings-theme--active settings-theme-dark'
                : 'settings-theme settings-theme-dark'
            }
            onClick={() => setTheme('dark')}
          >
            {theme === 'dark' && (
              <div className="settings-theme-icon">
                <FaCircleCheck />
              </div>
            )}
          </div>
        </Tooltip>
        <Tooltip text={t('settings.personalisation.themeSystem')} color="gray">
          <div
            className={
              theme === 'system'
                ? 'settings-theme settings-theme--active'
                : 'settings-theme'
            }
            onClick={() => setTheme('system')}
          >
            {theme === 'system' && (
              <div className="settings-theme-icon">
                <FaCircleCheck />
              </div>
            )}
            <div className="settings-theme-system-icon">
              <LiaSyncSolid />
            </div>
          </div>
        </Tooltip>
      </div>
    </>
  );
};

SettingsPersonalisationTheme.displayName = 'SettingsPersonalisationTheme';

export default SettingsPersonalisationTheme;
