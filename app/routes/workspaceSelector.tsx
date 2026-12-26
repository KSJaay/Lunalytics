import { observer } from 'mobx-react-lite';
import useUserContext from '../context/user';
import useFetch from '../hooks/useFetch';
import Loading from '../components/ui/loading';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import { AUTH_ERRORS } from '../../shared/constants/errors/auth';
import useCurrentPath from '../hooks/useCurrentPath';

/**
 * This component is for checking if user currently exists and if they don't then set the current URL
 * to session storage and then redirect them to the login screen so they can create an account
 */

const WorkspaceSelector = observer(
  ({ children }: { children: React.ReactNode }) => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { setUser, hasFetched } = useUserContext();

    const currentlUrlWithParams = useCurrentPath(true);

    const { isLoading } = useFetch({
      hasFetched,
      url: '/api/user',
      onSuccess: (data) => setUser(data),
      onFailure: (error) => {
        const authErrorCode = error?.response?.data?.code;

        if (authErrorCode && AUTH_ERRORS[authErrorCode]) {
          sessionStorage.setItem('redirect_url', currentlUrlWithParams);
          return navigate('/login');
        }

        toast.error(t('workspace.error.noSession'));
      },
    });

    if (isLoading) {
      return <Loading />;
    }

    return children;
  }
);

export default WorkspaceSelector;
