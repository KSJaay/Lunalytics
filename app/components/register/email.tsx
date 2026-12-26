// import dependencies
import { ProgressBar, Input } from '@lunalytics/ui';
import { Trans, useTranslation } from 'react-i18next';

interface RegisterEmailFormProps {
  handleInput: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handlePageChange: (page: string) => void;
  inputs?: Record<string, any>;
  errors?: Record<string, any>;
}

const RegisterEmailForm = ({
  handleInput,
  handlePageChange,
  inputs = {},
  errors = {},
}: RegisterEmailFormProps) => {
  const { t } = useTranslation();

  return (
    <>
      <div className="auth-form-title">{t('register.createAccount')}</div>
      <div className="auth-form-subtitle">
        {t('register.provideNameAndEmail')}
      </div>
      <div>
        <Input
          type="text"
          id="email"
          title={t('common.email')}
          error={errors['email'] && t(errors['email'])}
          defaultValue={inputs['email']}
          onBlur={handleInput}
        />
        <Input
          type="text"
          id="username"
          title={t('common.username')}
          error={errors['username'] && t(errors['username'])}
          defaultValue={inputs['username']}
          onBlur={handleInput}
        />
      </div>
      <button
        id="register-email-continue-button"
        className="auth-button"
        onClick={() => handlePageChange('password')}
      >
        {t('common.continue')}
      </button>
      <div className="auth-form-footer">
        <Trans
          i18nKey="register.alreadyHaveAccount"
          components={{
            link: (
              <a
                className="auth-form-footer-link"
                href="/login"
                id="register-email-login-link"
              />
            ),
          }}
        />
      </div>

      <ProgressBar sections={3} />
    </>
  );
};

RegisterEmailForm.displayName = 'RegisterEmailForm';

export default RegisterEmailForm;
