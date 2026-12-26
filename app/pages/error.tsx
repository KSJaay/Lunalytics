import '../styles/pages/error.scss';

// import dependencies
import { useNavigate } from 'react-router-dom';
import { Button } from '@lunalytics/ui';
import { useTranslation } from 'react-i18next';

const ErrorPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div className="error-page-container">
      <div className="error-page-header">
        <div>4</div>
        <img src="/logo.svg" className="error-page-header-image" />
        <div>4</div>
      </div>
      <div className="error-page-subtitle">
        {t('errorPage.notFound')}
      </div>
      <Button color={'gray'} onClick={() => navigate('/home')}>
        {t('errorPage.goHome')}
      </Button>
    </div>
  );
};

export default ErrorPage;
