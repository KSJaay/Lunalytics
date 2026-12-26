import '../../styles/pages/login.scss';

import { toast } from 'react-toastify';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button, Input } from '@lunalytics/ui';
import { useTranslation } from 'react-i18next';

import { createPutRequest } from '../../services/axios';

const WorkspaceJoinPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [searchParams] = useSearchParams();
  const inviteCode = searchParams.get('inviteCode');

  const handleSubmit = async () => {
    try {
      const inviteCode = (
        document.getElementById('inviteCode') as HTMLInputElement
      ).value?.trim();

      if (!inviteCode) {
        return toast.error(t('workspace.join.error.inviteCodeRequired'));
      }

      await createPutRequest('/api/workspace/join', {
        inviteCode,
      });

      navigate('/home');
    } catch {
      toast.error(t('workspace.join.error.failed'));
    }
  };

  return (
    <div className="auth-form-container">
      <div className="auth-form">
        <div className="auth-form-title">{t('workspace.join.title')}</div>
        <div className="auth-form-subtitle">
          {t('workspace.join.description')}
        </div>

        <Input
          id="inviteCode"
          title={t('workspace.join.inviteCode')}
          defaultValue={inviteCode || ''}
          isRequired
        />

        <div
          className="login-text-forgot-password"
          onClick={() => navigate('/workspace/create')}
        >
          {t('workspace.create.title')}
        </div>

        <Button variant="flat" fullWidth onClick={handleSubmit}>
          {t('workspace.join.title')}
        </Button>
      </div>
    </div>
  );
};

export default WorkspaceJoinPage;
