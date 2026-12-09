import './style.scss';

// import dependencies
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { ProgressBar, Input } from '@lunalytics/ui';

// import local files
import SetupDropdown from './dropdown';
import SetupTypeForm from './type';
import SetupDatabaseForm from './database';
import RegisterChecklist from '../register/checklist';
import useSetupFormContext from '../../hooks/useSetup';
import setupValidators from '../../../shared/validators/setup';
import submitSetup from '../../handlers/setup';
import { FaChevronLeft } from '../icons';

const SetupForm = () => {
  const navigate = useNavigate();
  const {
    errors,
    inputs,
    page,
    handlePageChange,
    handleBack,
    handleInput,
    setErrors,
  } = useSetupFormContext();

  const changePage = async () => {
    if (page.next === 'complete') {
      try {
        await submitSetup(setErrors, 'advanced', inputs);

        return navigate('/workspace/create');
      } catch (error: any) {
        console.log(error);
        if (error?.response?.data) {
          if (error?.response?.data?.errorType === 'ownerExists') {
            return navigate('/login');
          }

          if (error?.response?.data?.general) {
            toast.error(error?.response?.data?.general);
          }

          return setErrors(error?.response?.data);
        }

        return toast.error(
          'Error occurred while creating user and setting up configuration.'
        );
      }
    }

    handlePageChange(page.next);
  };

  return (
    <>
      {page.prev && (
        <div
          id="setup-back-button"
          className="auth-setup-back-button"
          onClick={handleBack}
        >
          <FaChevronLeft />
          Back
        </div>
      )}

      <div className="auth-form-title">{page.title}</div>
      <div className="auth-form-subtitle">{page.subtitle}</div>

      {page.inputs &&
        page.inputs.map((input) => {
          const type = input.type;
          const id = 'id' in input ? input.id : '';
          const validator = id ? setupValidators[id] : undefined;

          if (type === 'text' || type === 'password') {
            return (
              <Input
                key={id}
                {...input}
                error={errors[id]}
                onChange={handleInput}
                value={inputs[id] || ''}
                onBlur={(e: React.ChangeEvent<HTMLInputElement>) =>
                  validator?.(e.target.value, setErrors, inputs.password)
                }
              />
            );
          }

          if (type === 'checklist') {
            return (
              <RegisterChecklist
                key={'checklist'}
                password={inputs['password']}
              />
            );
          }

          if (type === 'dropdown') {
            return <SetupDropdown key={id} {...input} />;
          }
        })}

      {page.name === 'type' && <SetupTypeForm />}
      {page.name === 'database' && <SetupDatabaseForm />}

      {page.hideButton ? null : (
        <button
          id={page.submit ? 'setup-complete-button' : 'setup-continue-button'}
          className="auth-button"
          onClick={changePage}
        >
          {page.submit ? 'Complete' : 'Continue'}
        </button>
      )}

      <div className="auth-form-subtitle">
        For any issues checkout our{' '}
        <a
          style={{ textDecoration: 'underline' }}
          target="_blank"
          rel="noreferrer"
          href="https://github.com/ksjaay/lunalytics"
        >
          Github
        </a>
      </div>

      <ProgressBar sections={6} progress={page.number} />
    </>
  );
};

SetupForm.displayName = 'SetupForm';

export default SetupForm;
