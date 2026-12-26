// import dependencies
import { toast } from 'react-toastify';
import { ProgressBar } from '@lunalytics/ui';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

// import local files
import { createGetRequest } from '../../services/axios';

const RegisterVerify = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const checkIsVerified = async () => {
    try {
      const query = await createGetRequest('/api/user/verfied');

      const user = query.data;

      if (!user.isVerified) {
        return toast.error(t('verify.notVerified'));
      }

      return navigate('/home');
    } catch (error) {
      console.log(error);
      toast.error(t('verify.error'));
    }
  };

  return (
    <>
      <div className="auth-form-title">{t('verify.title')}</div>
      <div className="auth-form-verify-text">
        {t('verify.description')}
      </div>
      <button
        id="register-verify-continue-button"
        className="auth-button"
        onClick={checkIsVerified}
      >
        {t('common.continue')}
      </button>

      <ProgressBar sections={3} progress={3} />
    </>
  );
};

export default RegisterVerify;
