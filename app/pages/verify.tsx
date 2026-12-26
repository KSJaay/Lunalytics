import '../styles/pages/verify.scss';
import { Button } from '@lunalytics/ui';
import { StatusLogo } from '../components/icons';
import { useNavigate } from 'react-router-dom';
import { createGetRequest } from '../services/axios';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';

const Verify = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const checkIsVerified = async () => {
    try {
      const query = await createGetRequest('/api/user/verfied');

      const user = query.data;

      if (!user.isVerified) {
        return toast.error(t('verify.notVerified'));
      }

      const redirectUrl = sessionStorage.getItem('redirect_url');

      if (redirectUrl) {
        sessionStorage.removeItem('redirect_url');
        return navigate(redirectUrl);
      }

      return navigate('/home');
    } catch (error) {
      console.log(error);
      toast.error(t('verify.error'));
    }
  };

  return (
    <div className="verify-container">
      <div className="verify-logo">
        <StatusLogo size={150} />
      </div>
      <div className="verify-title">{t('verify.title')}</div>
      <div className="verify-description">
        {t('verify.description')}
      </div>

      <Button onClick={checkIsVerified} variant="flat">
        {t('common.continue')}
      </Button>
    </div>
  );
};

export default Verify;
