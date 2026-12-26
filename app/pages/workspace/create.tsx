import '../../styles/pages/login.scss';

import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { Button, Input } from '@lunalytics/ui';
import { useTranslation } from 'react-i18next';

import { createPostRequest } from '../../services/axios';
import { observer } from 'mobx-react-lite';

const WorkspaceCreatePage = observer(() => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      const workspaceName = (
        document.getElementById('workspaceName') as HTMLInputElement
      ).value?.trim();

      const workspaceIcon = (
        document.getElementById('workspaceIcon') as HTMLInputElement
      ).value?.trim();

      if (!workspaceName) {
        return toast.error(t('workspace.create.error.nameRequired'));
      }

      if (workspaceName.length > 32) {
        return toast.error(t('workspace.create.error.nameTooLong'));
      }

      await createPostRequest('/api/workspace/create', {
        name: workspaceName,
        icon: workspaceIcon,
      });

      navigate('/home');
    } catch {
      toast.error(t('workspace.create.error.failed'));
    }
  };

  return (
    <div className="auth-form-container">
      <div className="auth-form">
        <div className="auth-form-title">{t('workspace.create.title')}</div>
        <div className="auth-form-subtitle">
          {t('workspace.create.description')}
        </div>

        <Input
          id="workspaceName"
          title={t('workspace.create.name')}
          placeholder={t('workspace.create.name')}
          isRequired
        />
        <Input
          id="workspaceIcon"
          title={t('workspace.create.icon')}
          placeholder="https://lunalytics.xyz/logo.svg"
        />

        <div
          className="login-text-forgot-password"
          onClick={() => navigate('/workspace/join')}
        >
          {t('workspace.join.title')}
        </div>

        <div className="workspace-create-buttons">
          <Button
            variant="flat"
            color="gray"
            fullWidth
            onClick={() => navigate('/workspace/select')}
          >
            {t('workspace.create.myWorkspaces')}
          </Button>

          <Button variant="flat" fullWidth onClick={handleSubmit}>
            {t('workspace.create.title')}
          </Button>
        </div>
      </div>
    </div>
  );
});

export default WorkspaceCreatePage;
