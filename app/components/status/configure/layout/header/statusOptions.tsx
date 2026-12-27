// import dependencies
import { useMemo } from 'react';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';

// import local files
import Switch from '../../../../ui/switch';
import Tabs from '../../../../ui/tabs';
import {
  statusAlignments,
  statusSizes,
} from '../../../../../../shared/constants/status';
import useStatusPageContext from '../../../../../context/status-page';

const StatusConfigureLayoutHeaderStatusOptions = ({
  componentId,
  isModal,
}: {
  componentId: string;
  isModal: boolean;
}) => {
  const { t } = useTranslation();
  const { setComponentValue, getComponent, layoutItems } =
    useStatusPageContext(isModal);

  const component = useMemo(
    () => getComponent(componentId),
    [componentId, JSON.stringify(layoutItems)]
  );

  if (!component || component.type !== 'header') {
    return null;
  }

  const { status } = component;

  return (
    <div className="scl-options-column">
      <div className="sclh-options-title">
        {t('status.configure.shared.serviceStatus')}
      </div>
      <div className="sclh-options-list">
        <Switch
          label={t('status.configure.layout.header.showTitle')}
          shortDescription={t(
            'status.configure.layout.header.showTitleDescription'
          )}
          checked={status.showTitle}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            setComponentValue(componentId, 'status', {
              showTitle: e.target.checked,
            });
          }}
        />
        <Switch
          label={t('status.configure.layout.header.showServiceStatus')}
          shortDescription={t(
            'status.configure.layout.header.showServiceStatusDescription'
          )}
          checked={status.showStatus}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            setComponentValue(componentId, 'status', {
              showStatus: e.target.checked,
            });
          }}
        />
        <Tabs
          label={t('status.configure.layout.header.titleSize')}
          id="header-status-title-size"
          options={statusSizes}
          activeOption={status.titleSize}
          onChange={(value) => {
            setComponentValue(componentId, 'status', { titleSize: value });
          }}
        />
        <Tabs
          label={t('status.configure.layout.header.statusSize')}
          id="header-status-size"
          options={statusSizes}
          activeOption={status.statusSize}
          onChange={(value) => {
            setComponentValue(componentId, 'status', { statusSize: value });
          }}
        />

        <Tabs
          label={t('status.configure.layout.header.alignment')}
          id="header-status-alignment"
          options={statusAlignments}
          activeOption={status.alignment}
          onChange={(value) => {
            setComponentValue(componentId, 'status', { alignment: value });
          }}
        />
      </div>
    </div>
  );
};

StatusConfigureLayoutHeaderStatusOptions.displayName =
  'StatusConfigureLayoutHeaderStatusOptions';

export default observer(StatusConfigureLayoutHeaderStatusOptions);
