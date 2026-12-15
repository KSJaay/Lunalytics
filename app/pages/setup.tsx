import '../styles/pages/login.scss';

// import local files
import { useSetup } from '../hooks/useSetup';
import { SetupFormStateProvider } from '../hooks/useSetup';
import SetupForm from '../components/setup';
import useFetch from '../hooks/useFetch';
import Loading from '../components/ui/loading';
import { useNavigate } from 'react-router-dom';

const Setup = () => {
  const setupValues = useSetup();
  const navigate = useNavigate();

  const { isLoading } = useFetch({
    url: '/api/auth/setup/exists',
    onSuccess: (data) => {
      if (!data?.setupRequired) {
        return navigate('/workspace/select');
      }
    },
  });

  if (isLoading) {
    return <Loading />;
  }

  return (
    <SetupFormStateProvider value={setupValues}>
      <div className="auth-form-container">
        <div className="auth-form">
          <SetupForm />
        </div>
      </div>
    </SetupFormStateProvider>
  );
};

export default Setup;
