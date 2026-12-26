import { useTranslation } from 'react-i18next';

const StatusFooter = () => {
  const { t } = useTranslation();

  return (
    <div className="status-page-footer">
      <a
        target="_blank"
        rel="noreferrer"
        href="https://github.com/ksjaay/lunalytics"
      >
        {t('status.configure.preview.poweredBy')}
      </a>
    </div>
  );
};

export default StatusFooter;
