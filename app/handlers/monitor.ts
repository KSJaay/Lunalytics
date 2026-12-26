// import dependencies
import { toast } from 'react-toastify';
import { getI18n } from 'react-i18next';

// import local files
import { createPostRequest } from '../services/axios';
import type { MonitorProps } from '../../shared/types/monitor';

const parseJson = (str: string | object | undefined) => {
  try {
    if (typeof str === 'string') {
      return JSON.parse(str);
    }
    if (typeof str === 'object') {
      if (Array.isArray(str)) return {};
      return str;
    }

    return {};
  } catch (error) {
    console.log(error);
    return {};
  }
};

const handleMonitor = async (
  form: Partial<MonitorProps>,
  isEdit: boolean,
  closeModal: () => void,
  setMonitor: (monitor: MonitorProps) => void
) => {
  try {
    const apiPath = isEdit ? '/api/monitor/edit' : '/api/monitor/add';

    const { headers, body, ...rest } = form;

    const parsedHeaders = parseJson(headers);
    const parsedBody = parseJson(body);

    const query = await createPostRequest(apiPath, {
      headers: parsedHeaders,
      body: parsedBody,
      ...rest,
    });

    const data = query.data as MonitorProps;

    setMonitor(data);

    toast.success(
      getI18n().t(isEdit ? 'monitor.toast.edited' : 'monitor.toast.added')
    );
    return closeModal();
  } catch (error: any) {
    if (error.response?.status === 422) {
      const message = error.response.data;
      return toast.error(
        typeof message === 'string' ? getI18n().t(message) : message
      );
    }

    toast.error(getI18n().t('common.error.somethingWentWrong'));
  }
};

export default handleMonitor;
