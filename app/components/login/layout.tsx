// import dependencies
import { useTranslation } from 'react-i18next';

// import local files
import { getProviderById } from '../../../shared/constants/provider';

interface LoginLayoutProps {
  showProviders?: boolean;
  providers?: Array<string>;
  title?: string;
  subtitle?: string | React.ReactNode;
  children?: React.ReactNode;
}

const LoginLayout = ({
  showProviders = false,
  providers = [],
  title,
  subtitle,
  children,
}: LoginLayoutProps) => {
  const { t } = useTranslation();

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header-design" />
        <header className="login-header">
          <img src="/logo.svg" className="login-header-logo" />
          <h1 className="login-header-title" id="auth-title">
            {title ?? t('login.welcomeBack')}
          </h1>
          {subtitle ? (
            <div className="login-header-description" id="auth-subtitle">
              {subtitle}
            </div>
          ) : null}
        </header>

        {showProviders && providers.length ? (
          <>
            <div className="providers">
              {providers.map((providerId) => {
                const provider = getProviderById(providerId);

                if (!provider) return null;

                return (
                  <a
                    key={provider.id}
                    className="provider-btn"
                    href={`/api/auth/platform/${provider.id}`}
                  >
                    <img
                      src={provider.icon}
                      alt={provider.name}
                      className="provider-btn-icon"
                    />
                  </a>
                );
              })}
            </div>

            <div className="divider">
              <div className="centered-text-with-lines">
                <span className="line" />
                <span className="text">{t('login.or')}</span>
                <span className="line" />
              </div>
            </div>
          </>
        ) : null}

        {children}
      </div>
    </div>
  );
};

export default LoginLayout;
