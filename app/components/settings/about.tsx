import './about.scss';

import { useTranslation } from 'react-i18next';

const SettingAbout = () => {
  const { t } = useTranslation();
  // eslint-disable-next-line no-undef
  // @ts-ignore
  const version = __APP_VERSION__ || '0.6.0';

  return (
    <div className="settings-about-container">
      <img src="/logo.svg" className="settings-about-logo" />

      <div className="settings-about-title">Lunalytics</div>
      <div className="settings-about-version">
        {t('settings.about.version', { version })}
      </div>
      <div>
        <a
          href="https://github.com/KSJaay/lunalytics"
          target="_blank"
          rel="noreferrer"
          className="settings-about-link"
        >
          {t('settings.about.contribute')}
        </a>
        <div></div>
        <div></div>
      </div>
    </div>
  );
};

export default SettingAbout;
