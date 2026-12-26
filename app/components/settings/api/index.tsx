import './style.scss';

// import dependencies
import { toast } from 'react-toastify';
import { observer } from 'mobx-react-lite';
import { Button } from '@lunalytics/ui';
import { IoKey } from 'react-icons/io5';
import { useTranslation } from 'react-i18next';
import { API_TOKEN_ERRORS } from '../../../../shared/constants/errors/apiToken';

// import local files
import useTokensContext from '../../../context/tokens';
import SettingsApiCreateModal from '../../modal/settings/api/createOrEdit';
import ManageApiToken from './token';
import useFetch from '../../../hooks/useFetch';
import useModalContext from '../../../context/modal';

const ManageApiTokens = () => {
  const { t } = useTranslation();
  const { allTokens, setTokens } = useTokensContext();
  const { openModal, closeModal } = useModalContext();

  useFetch({
    url: '/api/workspace/api-tokens',
    onSuccess: (data) => {
      setTokens(data || []);
    },
    onFailure: (error) => {
      if (error.response.data.code === API_TOKEN_ERRORS['AT003'].code) return;

      toast.error(t('settings.toast.fetchApiTokensFailed'));
    },
  });

  return (
    <div
      className="settings-account-container settings-account-scroll"
      id="manage"
    >
      {/* <div className="sat-header">
        <div style={{ flex: 1 }}>
          <div className="settings-subtitle" style={{ margin: '0px' }}>
            API Tokens
          </div>
          <div className="sat-subheader">
            API tokens can be used to authenticate your requests to Lunalytics.
          </div>
        </div>
        <div className="sat-create-btn">
          <Button
            variant="flat"
            color="primary"
            onClick={() =>
              openModal(<SettingsApiCreateModal closeModal={closeModal} />)
            }
          >
            Create Token
          </Button>
        </div>
      </div> */}

      <div className="settings-create-action">
        <Button
          id="settings-api-create-token-button"
          variant="flat"
          color="primary"
          onClick={() =>
            openModal(<SettingsApiCreateModal closeModal={closeModal} />)
          }
        >
          {t('settings.api.createToken')}
        </Button>
      </div>

      {!allTokens?.length ? (
        <div className="content-empty">
          <div className="content-empty-icon">
            <IoKey className="settings-empty-icon" />
          </div>
          <div className="content-empty-text">{t('settings.api.noTokens')}</div>
        </div>
      ) : null}

      {allTokens?.length
        ? allTokens.map((token) => (
            <ManageApiToken
              key={token.token}
              tokenId={token.token}
              tokenName={token.name}
              tokenPermissions={token.permission}
            />
          ))
        : null}
    </div>
  );
};

ManageApiTokens.displayName = 'ManageApiTokens';

export default observer(ManageApiTokens);
