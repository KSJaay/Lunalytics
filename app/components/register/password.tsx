// import dependencies
import { ProgressBar, Input } from '@lunalytics/ui';
import { Trans, useTranslation } from 'react-i18next';

// import local files
import RegisterChecklist from './checklist';

interface RegisterPasswordFormProps {
  handleInput: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: () => void;
  setPassword: (password: string) => void;
  inputs?: Record<string, any>;
  errors?: Record<string, any>;
}

const RegisterPasswordForm = ({
  handleInput,
  handleSubmit,
  setPassword,
  inputs = {},
  errors = {},
}: RegisterPasswordFormProps) => {
  const { t } = useTranslation();

  return (
    <>
      <div className="auth-form-title">{t('register.choosePassword')}</div>
      <div className="auth-form-subtitle">
        {t('register.enterPassword')}
      </div>
      <div>
        <Input
          type="password"
          id="password"
          title={t('common.password')}
          error={errors['password'] && t(errors['password'])}
          defaultValue={inputs['password']}
          onInput={setPassword}
          onBlur={handleInput}
        />

        <RegisterChecklist password={inputs['password']} />

        <Input
          type="password"
          id="confirmPassword"
          title={t('common.confirmPassword')}
          error={errors['confirmPassword'] && t(errors['confirmPassword'])}
          defaultValue={inputs['confirmPassword']}
          onBlur={handleInput}
        />
      </div>
      <button
        id="register-password-submit-button"
        type="submit"
        className="auth-button"
        onClick={handleSubmit}
      >
        {t('common.register')}
      </button>
      <div className="auth-form-footer">
        <Trans
          i18nKey="register.alreadyHaveAccount"
          components={{
            link: <a className="auth-form-footer-link" href="/login" />,
          }}
        />
      </div>

      <ProgressBar sections={3} progress={2} />
    </>
  );
};

RegisterPasswordForm.displayName = 'RegisterPasswordForm';

export default RegisterPasswordForm;
