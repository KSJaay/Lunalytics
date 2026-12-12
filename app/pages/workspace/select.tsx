import '../../styles/pages/login.scss';

import { FaPlus } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

import useFetch from '../../hooks/useFetch';
import Loading from '../../components/ui/loading';
import { setClientCookie } from '../../services/cookies';
import { WORKSPACE_ID_COOKIE } from '../../../shared/constants/cookies';
import { MdOutlineArrowForward } from 'react-icons/md';
import { Button } from '@lunalytics/ui';

const WorkspaceSelectPage = () => {
  const navigate = useNavigate();

  const { data, isLoading } = useFetch({
    url: '/api/user/workspaces',
    onFailure: (error: any) => {
      if (error.response && error.response.status === 401) {
        return navigate('/login');
      }

      return navigate('/error');
    },
  });

  if (isLoading) {
    return <Loading />;
  }

  const handleOnclick = (workspaceId: string) => {
    setClientCookie(WORKSPACE_ID_COOKIE, workspaceId);
    navigate('/home');
  };

  return (
    <div className="auth-form-container">
      <div className="auth-form">
        <div className="auth-form-title">Select Workspace</div>
        <div className="auth-form-subtitle">
          Choose an existing workspace or create a new one to get started.
        </div>

        <div className="workspace-select-content">
          {data && data.length > 0 ? (
            <ul className="workspace-select-list">
              {data.map((workspace: any) => (
                <li
                  key={workspace.id}
                  className="workspace-select-item"
                  onClick={() => handleOnclick(workspace.id)}
                >
                  <img
                    src={workspace.icon || '/logo.svg'}
                    alt={`${workspace.name} avatar`}
                    className="workspace-select-item-icon"
                  />
                  <div>{workspace.name}</div>
                  <div className="workspace-select-item-arrow">
                    <MdOutlineArrowForward size={20} />
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="workspace-select-empty">No workspaces found.</div>
          )}
          {data && data.length > 0 ? (
            <li
              className="workspace-select-add"
              onClick={() => navigate('/workspace/create')}
            >
              <div className="workspace-select-add-icon">
                <FaPlus size={20} />
              </div>
              Add New Workspace
            </li>
          ) : (
            <Button
              fullWidth
              variant="flat"
              onClick={() => navigate('/workspace/create')}
            >
              Create new workspace
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

WorkspaceSelectPage.displayName = 'WorkspaceSelectPage';

export default WorkspaceSelectPage;
