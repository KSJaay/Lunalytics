import { useState } from 'react';
import '../styles/pages/setup.scss';
import { Button, Input } from '@lunalytics/ui';
import { useTranslation } from 'react-i18next';
import SetupImportSQLite from '../components/setup/import/sqlite';

type SourceType = 'json' | 'sqlite' | 'mariadb';

const SetupImport = () => {
  const { t } = useTranslation();
  const [source, setSource] = useState<SourceType>('sqlite');
  const [file, setFile] = useState<File | null>(null);
  const [hasContinued, setHasContinued] = useState(false);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0] ?? null;
    setFile(selected);
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const onContinue = () => {
    setHasContinued(true);
  };

  if (hasContinued && file) {
    return (
      <div className="import-wrapper">
        <div className="import-card">
          <h2>{t('setup.import.importingFrom', { source: 'SQLite' })}</h2>

          <SetupImportSQLite file={file} />

          <Button fullWidth variant="flat" as="button">
            {t('common.continue')}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="import-wrapper">
      <div className="import-card">
        <h2>{t('setup.import.uptimeKumaTitle')}</h2>

        <div className="source-switch">
          {['sqlite', 'mariadb'].map((type) => (
            <button
              key={type}
              className={source === type ? 'active' : ''}
              onClick={() => {
                setSource(type as SourceType);
                setFile(null);
              }}
            >
              {type.toUpperCase()}
            </button>
          ))}
        </div>

        {source === 'sqlite' && (
          <label className={`file-input ${file ? 'has-file' : ''}`}>
            <input
              type="file"
              accept=".db,.sqlite,.sqlite3"
              onChange={onFileChange}
            />

            {!file ? (
              <span>{t('setup.import.uploadFile', { type: 'SQLite' })}</span>
            ) : (
              <div className="file-info">
                <strong>{file.name}</strong>
                <small>{formatSize(file.size)}</small>
                <em>{t('setup.import.clickToReplace')}</em>
              </div>
            )}
          </label>
        )}

        {source === 'mariadb' && (
          <div className="db-form">
            <Input placeholder={t('common.host')} />
            <Input placeholder={t('setup.import.portPlaceholder')} />
            <Input placeholder={t('setup.database.name')} />
            <Input placeholder={t('common.username')} />
            <Input type="password" placeholder={t('common.password')} />
          </div>
        )}

        <Button
          fullWidth
          disabled={!file && source !== 'mariadb'}
          variant="flat"
          as="button"
          onClick={onContinue}
        >
          {t('common.continue')}
        </Button>
      </div>
    </div>
  );
};

export default SetupImport;
