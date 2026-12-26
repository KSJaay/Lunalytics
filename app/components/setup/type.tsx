import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import submitSetup from '../../handlers/setup';
import useSetupFormContext from '../../hooks/useSetup';

const SetupTypeForm = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { inputs, page, handlePageChange, setErrors } = useSetupFormContext();

  const handleSubmit = async () => {
    try {
      await submitSetup(setErrors, 'basic', inputs);

      return navigate('/workspace/create');
    } catch (error: any) {
      console.log(error);

      if (error?.response?.data) {
        if (error?.response?.data?.errorType === 'ownerExists') {
          return navigate('/login');
        }

        return setErrors(error?.response?.data);
      }

      return toast.error(t('setup.error.userAndConfigOccurred'));
    }
  };

  return (
    <>
      <div className="auth-setup-type-container">
        <div
          id="setup-type-basic-selector"
          className="auth-setup-type-content"
          onClick={handleSubmit}
        >
          <div className="auth-setup-type-title">
            {t('setup.type.basicTitle')}
          </div>
          <div className="auth-setup-type-subtitle">
            {t('setup.type.basicDescription')}
          </div>
        </div>
        <div
          id="setup-type-advanced-selector"
          className="auth-setup-type-content"
          onClick={() => handlePageChange(page.next)}
        >
          <div className="auth-setup-type-title">
            {t('setup.type.advancedTitle')}
          </div>
          <div className="auth-setup-type-subtitle">
            {t('setup.type.advancedDescription')}
          </div>
        </div>
      </div>
    </>
  );
};

export default SetupTypeForm;
