import './styles.scss';

import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';
import { FaTrashCan } from 'react-icons/fa6';
import { Button, Input } from '@lunalytics/ui';
import { useEffect, useMemo, useState } from 'react';

// import local files
import Switch from '../../../ui/switch';
import useStatusPageContext from '../../../../context/status-page';

const StatusConfigureSettings = () => {
  const { t } = useTranslation();
  const [domainSize, setDomainSize] = useState(1);
  const { changeValues, settings } = useStatusPageContext();
  const domains = useMemo(
    () => settings.customDomains || [],
    [settings.customDomains]
  );

  useEffect(() => {
    setDomainSize(domains.length || 1);
  }, [domains]);

  return (
    <>
      <div className="scc-block">
        <div>
          <div className="scc-title">
            {t('status.configure.settings.nameAndHomepage')}
          </div>
        </div>

        <div className="sc-settings-name">
          <div>
            <label className="input-label" id={`text-input-label-status-url`}>
              {t('status.configure.settings.statusPageUrl')}
            </label>

            <div className="input-short-description">
              {t('status.configure.settings.statusPageUrlDescription')}
            </div>

            <div
              className="text-input-container sc-settings-url"
            >
              <div
                className="text-input sc-settings-url-prefix"
              >
                /status/
              </div>
              <input
                type="text"
                className="text-input sc-settings-url-input"
                id={'status-url'}
                tabIndex={0}
                value={settings.url}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  changeValues({ url: e.target.value });
                }}
              />
            </div>
          </div>

          <div>
            <Input
              title={t('status.configure.settings.name')}
              placeholder={t('common.status')}
              subtitle={t('status.configure.settings.nameDescription')}
              value={settings.title}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                changeValues({ title: e.target.value });
              }}
            />
          </div>
          <div>
            <Input
              title={t('status.configure.settings.homepageUrl')}
              placeholder="https://lunalytics.xyz"
              subtitle={t('status.configure.settings.homepageUrlDescription')}
              value={settings.homepageUrl}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                changeValues({ homepageUrl: e.target.value });
              }}
            />
          </div>
        </div>
      </div>

      <div className="scc-block">
        <div>
          <div className="scc-title">
            {t('status.configure.settings.customDomain')}
          </div>
          <div className="scc-description">
            {t('status.configure.settings.customDomainDescription')}
          </div>
        </div>

        <div className="sc-settings-domains">
          {Array.from({ length: domainSize }).map((_, index) => (
            <div
              className="sc-settings-domain"
              key={index}
            >
              <Input
                key={index}
                value={domains[index] || ''}
                placeholder={t(
                  'status.configure.settings.customDomainPlaceholder'
                )}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  changeValues({
                    customDomains: [
                      ...domains.slice(0, index),
                      e.target.value,
                      ...domains.slice(index + 1),
                    ],
                  });
                }}
                className="sc-settings-domain-input"
                fullWidth
              />

              <div
                className="sc-settings-domain-delete"
                onClick={() => {
                  changeValues({
                    customDomains: domains.filter((_, i) => i !== index),
                  });
                  setDomainSize(domainSize - 1);
                }}
              >
                <FaTrashCan size={18} />
              </div>
            </div>
          ))}

          <Button
            fullWidth
            variant="flat"
            onClick={() => setDomainSize(domainSize + 1)}
          >
            {t('status.configure.settings.addCustomDomain')}
          </Button>
        </div>
      </div>

      <div className="scc-block">
        <div className="scc-title">
          {t('status.configure.settings.toggleSettings')}
        </div>

        <div className="sc-settings-toggles">
          <Switch
            label={t('status.configure.settings.publiclyAvailable')}
            shortDescription={t(
              'status.configure.settings.publiclyAvailableDescription'
            )}
            checked={settings.isPublic}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              changeValues({ isPublic: e.target.checked });
            }}
          />
          <Switch
            label={t('status.configure.settings.hidePausedMonitors')}
            shortDescription={t(
              'status.configure.settings.hidePausedMonitorsDescription'
            )}
            checked={settings.hidePaused}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              changeValues({ hidePaused: e.target.checked });
            }}
          />
        </div>
      </div>
    </>
  );
};

StatusConfigureSettings.displayName = 'StatusConfigureSettings';

export default observer(StatusConfigureSettings);
