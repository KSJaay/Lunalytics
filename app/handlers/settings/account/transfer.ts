// import dependencies
import { toast } from 'react-toastify';
import { getI18n } from 'react-i18next';

// import local files
import { createPostRequest } from '../../../services/axios';

const handleTransferAccount = async (email, closeModal) => {
  try {
    const query = await createPostRequest('/api/user/transfer/ownership', {
      email,
    });

    if (query.status === 200) {
      toast.success(getI18n().t('settings.toast.ownershipTransferred'));
      closeModal();
    }
  } catch (error) {
    console.log(error);
    toast.error(getI18n().t('common.error.somethingWentWrong'));
  }
};

export default handleTransferAccount;
