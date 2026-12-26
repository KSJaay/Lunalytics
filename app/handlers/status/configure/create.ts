import { toast } from 'react-toastify';
import { getI18n } from 'react-i18next';
import validateStatusSettings from '../../../../shared/validators/status/settings';
import validateStatusLayout from '../../../../shared/validators/status/layout';
import { createPostRequest } from '../../../services/axios';
import {
  ObjectSchemaValidatorError,
  StatusPageValidatorError,
} from '../../../../shared/utils/errors';

interface SettingsProps {
  font: string;
  theme: string;
  headerBackground: string;
  background: string;
  textColor: string;
  highlight: string;
  url: string;
  logo: string;
  title: string;
  homepageUrl: string;
  isPublic: boolean;
  hidePaused: boolean;
}

const handleCreateOrEditStatusPage = async (
  settings: SettingsProps,
  layout: Array<any> = [],
  callback: (data: any) => void,
  isEdit: boolean,
  statusPageId?: string
) => {
  const i18n = getI18n();

  try {
    validateStatusSettings(settings);
    validateStatusLayout(layout);

    const monitors = layout
      .filter((item) => item.type === 'uptime' || item.type === 'metrics')
      .reduce((a, b) => [...a, ...b.monitors], []);

    if (monitors.length === 0) {
      toast.error(i18n.t('status.error.noMonitors'));

      return false;
    }

    const url = isEdit
      ? `/api/status-pages/update`
      : '/api/status-pages/create';

    const query = await createPostRequest(url, {
      statusId: statusPageId,
      settings,
      layout,
    });

    const message = isEdit
      ? i18n.t('status.updated')
      : i18n.t('status.created');

    toast.success(message);
    callback(query.data.data);

    return true;
  } catch (error: any) {
    if (
      error instanceof ObjectSchemaValidatorError ||
      error instanceof StatusPageValidatorError
    ) {
      toast.error(i18n.t(error.message, { nsSeparator: false }));
      return false;
    }

    if (error.response?.data?.message) {
      const message = error.response.data.message;

      toast.error(
        isEdit
          ? i18n.t('status.error.unableToEdit', { message })
          : i18n.t('status.error.unableToCreate', { message })
      );

      return false;
    }

    toast.error(i18n.t('common.error.unknownErrorTryAgain'));
    return false;
  }
};

export default handleCreateOrEditStatusPage;
