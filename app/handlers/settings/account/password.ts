// import dependencies
import { toast } from 'react-toastify';
import { getI18n } from 'react-i18next';

// import local files
import validators from '../../../../shared/validators';
import { createPostRequest } from '../../../services/axios';

const handleChangePassword = async ({
  currentPassword,
  newPassword,
  repeatPassword,
  handleErrors,
  closeModal,
}: {
  currentPassword: string;
  newPassword: string;
  repeatPassword: string;
  handleErrors: (key: string, error: string) => void;
  closeModal: () => void;
}) => {
  try {
    if (newPassword !== repeatPassword) {
      return handleErrors(
        'repeat',
        getI18n().t('settings.account.passwordMismatch')
      );
    }

    const isInvalid = validators.auth.password(newPassword);

    if (isInvalid.isValidationError) {
      return handleErrors('new', isInvalid.message);
    }

    const query = await createPostRequest('/api/user/update/password', {
      currentPassword,
      newPassword,
    });

    if (query.status === 200) {
      toast.success(getI18n().t('settings.toast.passwordChanged'));
      closeModal();
    }
  } catch (error) {
    if (error.response?.data?.current) {
      return handleErrors('current', error.response?.data?.current);
    }

    if (error?.response?.status === 400) {
      return handleErrors('new', error.response.data?.message);
    }

    toast.error(getI18n().t('common.error.somethingWentWrong'));
  }
};

export default handleChangePassword;
