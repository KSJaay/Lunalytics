import { Button } from '@lunalytics/ui';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

interface LoginFormProps {
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  buttonText?: string;
  children?: React.ReactNode;
  showForgottenPasswordCta?: boolean;
}

const LoginForm = ({
  onSubmit,
  buttonText,
  children,
  showForgottenPasswordCta = true,
}: LoginFormProps) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <form className="login-form" onSubmit={onSubmit}>
      {children}

      {showForgottenPasswordCta ? (
        <div
          id="auth-forgot-password-link"
          className="login-text-forgot-password"
          onClick={() => navigate('/forgot-password')}
        >
          {t('login.forgotPassword')}
        </div>
      ) : null}
      <Button fullWidth variant="border" onClick={onSubmit} id="auth-button">
        {buttonText ?? t('common.continue')}
      </Button>
    </form>
  );
};

export default LoginForm;
