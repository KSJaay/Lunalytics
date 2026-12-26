import { useState } from 'react';
import '../styles/pages/setup.scss';
import { Button, Input } from '@lunalytics/ui';
import { useTranslation } from 'react-i18next';

type SourceType = 'json' | 'sqlite' | 'mariadb';

const SetupImportUpload = () => {
  const { t } = useTranslation();
  const [source, setSource] = useState<SourceType>('json');
  const [file, setFile] = useState<File | null>(null);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0] ?? null;
    setFile(selected);
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="import-wrapper">
      <div className="import-card">
        <h2>{t('setup.import.title')}</h2>

        <div className="source-switch">
          {['json', 'sqlite', 'mariadb'].map((type) => (
            <button
              id={`setup-import-source-${type}-tab`}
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

        {(source === 'json' || source === 'sqlite') && (
          <label className={`file-input ${file ? 'has-file' : ''}`}>
            <input
              id="setup-import-file-input"
              type="file"
              accept={source === 'json' ? '.json' : '.db,.sqlite,.sqlite3'}
              onChange={onFileChange}
            />

            {!file ? (
              <span>
                {t('setup.import.uploadFile', {
                  type: source === 'json' ? 'JSON' : 'SQLite',
                })}
              </span>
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
          id="setup-import-continue-button"
          fullWidth
          disabled={!file && source !== 'mariadb'}
          variant="flat"
          as="button"
        >
          {t('common.continue')}
        </Button>
      </div>
    </div>
  );
};

export default SetupImportUpload;
