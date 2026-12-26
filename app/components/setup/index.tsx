import './style.scss';

// import dependencies
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { Trans, useTranslation } from 'react-i18next';
import { ProgressBar, Input } from '@lunalytics/ui';

// import local files
import SetupDropdown from './dropdown';
import SetupTypeForm from './type';
import SetupDatabaseForm from './database';
import RegisterChecklist from '../register/checklist';
import useSetupFormContext from '../../hooks/useSetup';
import setupValidators from '../../../shared/validators/setup';
import submitSetup from '../../handlers/setup';
import { FaChevronLeft } from '../icons';

const pageText: Record<string, { title: string; subtitle: string }> = {
  email: {
    title: 'setup.pages.email.title',
    subtitle: 'setup.pages.email.subtitle',
  },
  password: {
    title: 'register.choosePassword',
    subtitle: 'register.enterPassword',
  },
  type: { title: 'setup.pages.type.title', subtitle: 'setup.selectOption' },
  database: { title: 'setup.database.select', subtitle: 'setup.selectOption' },
  secrets: {
    title: 'setup.pages.secrets.title',
    subtitle: 'setup.pages.secrets.subtitle',
  },
};

const inputTitles: Record<string, string> = {
  email: 'common.email',
  username: 'common.username',
  password: 'common.password',
  confirmPassword: 'common.confirmPassword',
  websiteUrl: 'setup.pages.secrets.websiteUrl',
  retentionPeriod: 'setup.pages.secrets.retentionPeriod',
};

const SetupForm = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const {
    errors,
    inputs,
    page,
    handlePageChange,
    handleBack,
    handleInput,
    setErrors,
  } = useSetupFormContext();

  const changePage = async () => {
    if (page.next === 'complete') {
      try {
        await submitSetup(setErrors, 'advanced', inputs);

        return navigate('/workspace/create');
      } catch (error: any) {
        console.log(error);
        if (error?.response?.data) {
          if (error?.response?.data?.errorType === 'ownerExists') {
            return navigate('/login');
          }

          if (error?.response?.data?.general) {
            toast.error(t(error?.response?.data?.general));
          }

          return setErrors(error?.response?.data);
        }

        return toast.error(t('setup.error.userAndConfigOccurred'));
      }
    }

    handlePageChange(page.next);
  };

  return (
    <>
      {page.prev && (
        <div
          id="setup-back-button"
          className="auth-setup-back-button"
          onClick={handleBack}
        >
          <FaChevronLeft />
          {t('setup.back')}
        </div>
      )}

      <div className="auth-form-title">
        {t(pageText[page.name]?.title ?? page.title)}
      </div>
      <div className="auth-form-subtitle">
        {t(pageText[page.name]?.subtitle ?? page.subtitle)}
      </div>

      {page.inputs &&
        page.inputs.map((input) => {
          const type = input.type;
          const id = 'id' in input ? input.id : '';
          const validator = id ? setupValidators[id] : undefined;
          const title = 'title' in input ? input.title : '';

          if (type === 'text' || type === 'password') {
            return (
              <Input
                key={id}
                {...input}
                title={t(inputTitles[id] ?? title)}
                error={errors[id] && t(errors[id])}
                onChange={handleInput}
                value={inputs[id] || ''}
                onBlur={(e: React.ChangeEvent<HTMLInputElement>) =>
                  validator?.(e.target.value, setErrors, inputs.password)
                }
              />
            );
          }

          if (type === 'checklist') {
            return (
              <RegisterChecklist
                key={'checklist'}
                password={inputs['password']}
              />
            );
          }

          if (type === 'dropdown') {
            return <SetupDropdown key={id} {...input} />;
          }
        })}

      {page.name === 'type' && <SetupTypeForm />}
      {page.name === 'database' && <SetupDatabaseForm />}

      {page.hideButton ? null : (
        <button
          id={page.submit ? 'setup-complete-button' : 'setup-continue-button'}
          className="auth-button"
          onClick={changePage}
        >
          {page.submit ? t('setup.complete') : t('common.continue')}
        </button>
      )}

      <div className="auth-form-subtitle">
        <Trans
          i18nKey="setup.helpText"
          components={{
            link: (
              <a
                className="auth-setup-help-link"
                target="_blank"
                rel="noreferrer"
                href="https://github.com/ksjaay/lunalytics"
              />
            ),
          }}
        />
      </div>

      <ProgressBar sections={6} progress={page.number} />
    </>
  );
};

SetupForm.displayName = 'SetupForm';

export default SetupForm;
