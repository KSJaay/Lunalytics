import '../styles/pages/login.scss';

// import dependencies
import { toast } from 'react-toastify';
import { Input } from '@lunalytics/ui';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

// import local files
import useFetch from '../hooks/useFetch';
import handleLogin from '../handlers/login';
import useSingleAuth from '../hooks/useSingleAuth';
import Loading from '../components/ui/loading';
import LoginForm from '../components/login/form';
import handleRegister from '../handlers/register';
import LoginLayout from '../components/login/layout';
import { createPostRequest } from '../services/axios';
import RegisterChecklist from '../components/register/checklist';
import validators from '../../shared/validators';

interface EditEmailProps extends React.HTMLAttributes<HTMLDivElement> {
  email: string;
}

const EditEmail = ({ email, ...props }: EditEmailProps) => {
  const { t } = useTranslation();

  return (
    <div className="login-header-subtitle">
      {email}
      <div className="login-header-subtitle-link" {...props}>
        {t('common.edit')}
      </div>
    </div>
  );
};

const Login = () => {
  const [searchParams] = useSearchParams();
  const { isLoading, data } = useFetch({
    url: '/api/auth/config',
    onFailure: (error) => {
      console.error('Error fetching auth config:', error);
    },
  });

  const {
    errors,
    inputs,
    page,
    setPage,
    handleInput,
    handleInputChange,
    setErrors,
  } = useSingleAuth();

  const navigate = useNavigate();
  const { t } = useTranslation();

  if (isLoading) {
    return <Loading />;
  }

  const providers = data?.providers?.sort() || [];

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      if (page === 'email') {
        if (!inputs.email) {
          return setErrors({ email: 'common.error.emailInvalid' });
        }

        const isInvalid = validators.auth.email(inputs.email);

        if (isInvalid.isValidationError) {
          return setErrors({ email: isInvalid.message });
        }

        const userExists = await createPostRequest('/api/auth/user/exists', {
          email: inputs.email,
        }).catch((error) => ({ status: error?.response?.status || 500 }));

        if (userExists.status === 200) {
          return setPage('password');
        }

        setPage('register');
      }

      if (page === 'password') {
        await handleLogin(inputs, setErrors, navigate);
      }

      if (page === 'register') {
        await handleRegister(
          inputs,
          setErrors,
          navigate,
          searchParams.get('invite')
        );
      }
    } catch (error) {
      console.log(error);
      toast.error(t('login.error.submission'));
    }
  };

  if (page === 'email') {
    return (
      <LoginLayout
        showProviders
        providers={providers}
        title={t('login.welcomeBack')}
        subtitle={
          <>
            <div>{t('login.enterEmail')}</div>
            {errors['general'] && (
              <div className="input-error-general">{t(errors['general'])}</div>
            )}
          </>
        }
      >
        <LoginForm onSubmit={onSubmit}>
          <Input
            title={t('common.email')}
            placeholder="example@lunalytics.xyz"
            id="email"
            value={inputs.email || ''}
            error={errors.email && t(errors.email)}
            onBlur={handleInput}
            onChange={handleInputChange}
          />
        </LoginForm>
      </LoginLayout>
    );
  }

  if (page === 'password') {
    return (
      <LoginLayout
        onSubmit={onSubmit}
        title={t('login.enterPassword')}
        subtitle={
          <>
            <EditEmail
              email={inputs.email}
              onClick={() => {
                handleInputChange({ target: { id: 'password', value: '' } });
                setPage('email');
                return;
              }}
            />
            {errors['general'] && (
              <div className="input-error-general">{t(errors['general'])}</div>
            )}
          </>
        }
      >
        <LoginForm buttonText={t('login.signIn')} onSubmit={onSubmit}>
          <Input
            type="password"
            id="password"
            title={t('common.password')}
            onBlur={handleInput}
            onChange={handleInputChange}
            value={inputs.password || ''}
            error={errors.password && t(errors.password)}
          />
        </LoginForm>
      </LoginLayout>
    );
  }

  return (
    <LoginLayout
      onSubmit={onSubmit}
      title={t('login.enterDetails')}
      subtitle={
        <>
          <div>{t('login.enterDetailsSubtitle')}</div>

          <EditEmail
            email={inputs.email}
            onClick={() => {
              handleInputChange({ target: { id: 'password', value: '' } });
              handleInputChange({
                target: { id: 'confirmPassword', value: '' },
              });
              setPage('email');
            }}
          />

          {errors['general'] && (
            <div className="input-error-general">{t(errors['general'])}</div>
          )}
        </>
      }
    >
      <LoginForm buttonText={t('common.register')} onSubmit={onSubmit}>
        <Input
          title={t('common.username')}
          id="username"
          onBlur={handleInput}
          onChange={handleInputChange}
          value={inputs.username || ''}
          error={errors.username && t(errors.username)}
        />

        <Input
          type="password"
          id="password"
          title={t('common.password')}
          onBlur={handleInput}
          onChange={handleInputChange}
          value={inputs.password || ''}
          error={errors.password && t(errors.password)}
        />

        <RegisterChecklist password={inputs.password} />

        <Input
          type="password"
          id="confirmPassword"
          title={t('common.confirmPassword')}
          onBlur={handleInput}
          onChange={handleInputChange}
          value={inputs.confirmPassword || ''}
          error={errors.confirmPassword && t(errors.confirmPassword)}
        />
      </LoginForm>
    </LoginLayout>
  );
};

export default Login;
