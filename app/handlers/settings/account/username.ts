// import dependencies
import { toast } from 'react-toastify';
import { getI18n } from 'react-i18next';

// import local files
import validators from '../../../../shared/validators';
import { createPostRequest } from '../../../services/axios';

const handleChangeUsername = async (
  displayName?: string,
  handleError?: (error: string) => void,
  closeModal?: () => void
) => {
  try {
    const isInvalid = validators.auth.username(displayName);

    if (isInvalid.isValidationError) {
      return handleError(isInvalid.message);
    }

    const query = await createPostRequest('/api/user/update/username', {
      displayName,
    });

    if (query.status === 200) {
      toast.success(getI18n().t('settings.toast.usernameChanged'));
      closeModal?.();
    }

    return true;
  } catch (error) {
    if (error?.response?.data?.username) {
      return handleError?.(error?.response?.data?.username);
    }

    toast.error(getI18n().t('common.error.somethingWentWrong'));

    return false;
  }
};

export default handleChangeUsername;
