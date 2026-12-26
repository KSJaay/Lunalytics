// import dependencies
import { toast } from 'react-toastify';
import { getI18n } from 'react-i18next';

// import local files
import { createPostRequest } from '../services/axios';
import validators from '../../shared/validators';

const handleRegister = async (
  inputs: {
    email: string;
    username: string;
    password: string;
    confirmPassword: string;
  },
  setErrors: (errors: Record<string, string>) => void,
  navigate: (path: string) => void,
  invite: string | null
) => {
  try {
    const { email, username, password, confirmPassword } = inputs;

    const isInvalidPassword = validators.auth.password(password);

    if (isInvalidPassword.isValidationError) {
      return setErrors({ password: isInvalidPassword.message });
    }

    if (password !== confirmPassword) {
      console.log('2');
      return setErrors({ confirmPassword: 'register.passwordsDoNotMatch' });
    }

    const queryParams = invite ? { invite } : {};

    const query = await createPostRequest(
      '/api/auth/register',
      {
        email,
        username,
        password,
      },
      {},
      queryParams
    );

    toast.success(getI18n().t('register.success'));

    if (query.status === 201) {
      const redirect_url = sessionStorage.getItem('redirect_url');

      if (redirect_url) {
        sessionStorage.removeItem('redirect_url');
        return navigate(redirect_url);
      }

      return navigate('/home');
    }

    navigate('/verify');
  } catch (error: any) {
    if (error?.response?.data?.message) {
      const message = error.response.data.message;
      return setErrors(
        typeof message === 'string' ? { general: message } : message
      );
    }

    toast.error(getI18n().t('register.error.generic'));
  }
};

export default handleRegister;
