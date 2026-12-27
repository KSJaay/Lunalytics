// import dependencies
import { useMemo } from 'react';
import { observer } from 'mobx-react-lite';
import { useTranslation } from 'react-i18next';

// import local files
import Switch from '../../../../ui/switch';
import Tabs from '../../../../ui/tabs';
import {
  statusAlignments,
  statusRotations,
  statusSizes,
} from '../../../../../../shared/constants/status';
import useStatusPageContext from '../../../../../context/status-page';

const StatusConfigureLayoutHeaderLogoOptions = ({
  componentId,
  isModal,
}: {
  componentId: string;
  isModal: boolean;
}) => {
  const { t } = useTranslation();
  const { getComponent, setComponentValue, layoutItems } =
    useStatusPageContext(isModal);

  const component = useMemo(
    () => getComponent(componentId),
    [componentId, JSON.stringify(layoutItems)]
  );

  if (!component || component.type !== 'header') {
    return null;
  }

  const { title } = component;

  return (
    <div className="scl-options-column">
      <div className="sclh-options-title">
        {t('status.configure.layout.header.titleAndLogo')}
      </div>
      <div className="sclh-options-list">
        <Switch
          label={t('status.configure.layout.header.showLogo')}
          shortDescription={t(
            'status.configure.layout.header.showLogoDescription'
          )}
          checked={title.showLogo}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            setComponentValue(componentId, 'title', {
              showLogo: e.target.checked,
            });
          }}
        />
        <Switch
          label={t('status.configure.layout.header.showTitle')}
          shortDescription={t(
            'status.configure.layout.header.showTitleDescription'
          )}
          checked={title.showTitle}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            setComponentValue(componentId, 'title', {
              showTitle: e.target.checked,
            });
          }}
        />
        <Tabs
          label={t('status.configure.layout.header.logoSize')}
          id="header-logo-size"
          options={statusSizes}
          activeOption={title.logoSize}
          onChange={(value) => {
            setComponentValue(componentId, 'title', { logoSize: value });
          }}
        />
        <Tabs
          label={t('status.configure.layout.header.titleSize')}
          id="header-title-size"
          options={statusSizes}
          activeOption={title.titleSize}
          onChange={(value) => {
            setComponentValue(componentId, 'title', { titleSize: value });
          }}
        />
        <Tabs
          label={t('status.configure.layout.header.rotation')}
          id="header-title-rotation"
          options={statusRotations}
          activeOption={title.rotation}
          onChange={(value) => {
            setComponentValue(componentId, 'title', { rotation: value });
          }}
        />
        <Tabs
          label={t('status.configure.layout.header.alignment')}
          id="header-title-alignment"
          options={statusAlignments}
          activeOption={title.alignment}
          onChange={(value) => {
            setComponentValue(componentId, 'title', { alignment: value });
          }}
        />
      </div>
    </div>
  );
};

StatusConfigureLayoutHeaderLogoOptions.displayName =
  'StatusConfigureLayoutHeaderLogoOptions';

export default observer(StatusConfigureLayoutHeaderLogoOptions);
