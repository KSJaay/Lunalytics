import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';

const useClipboard = () => {
  const { t } = useTranslation();

  return async (text: string, message: string) => {
    if (!text) return;

    if (!navigator?.clipboard) {
      toast.error(t('ui.clipboard.notSupported'));
      return false;
    }

    // Try to save to clipboard
    try {
      await navigator.clipboard.writeText(text);
      toast.success(message || t('ui.clipboard.copied'));
      return true;
    } catch (error) {
      console.log(error);
      toast.error(t('ui.clipboard.failed'));
      return false;
    }
  };
};

export default useClipboard;
