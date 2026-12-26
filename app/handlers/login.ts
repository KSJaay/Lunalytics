// import dependencies
import { toast } from 'react-toastify';
import { getI18n } from 'react-i18next';

// import local files
import { createPostRequest } from '../services/axios';
import validators from '../../shared/validators';

const handleLogin = async (
  inputs: { email: string; password: string },
  setErrors: (errors: any) => void,
  navigate: (path: string) => void
) => {
  try {
    const { email, password } = inputs;

    for (const key of ['email', 'password'] as const) {
      const result = validators.auth[key](inputs[key]);
      if (result.isValidationError) {
        return setErrors({ [key]: result.message });
      }
    }

    const query = await createPostRequest('/api/auth/login', {
      email,
      password,
    });

    if (query.status === 200) {
      const redirect_url = sessionStorage.getItem('redirect_url');

      if (redirect_url) {
        sessionStorage.removeItem('redirect_url');
        return navigate(redirect_url);
      }

      return navigate('/workspace/select');
    }
  } catch (error: any) {
    if (error?.response?.status === 418) {
      return navigate('/verify');
    }

    if (error?.response?.data?.message) {
      return setErrors({ general: error.response?.data?.message });
    }

    toast.error(getI18n().t('login.error.generic'));
  }
};

export default handleLogin;
