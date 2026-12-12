// import dependencies
import { useMemo } from 'react';
import { observer } from 'mobx-react-lite';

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
}: {
  componentId: string;
}) => {
  const { getComponent, setComponentValue, layoutItems } =
    useStatusPageContext();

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
      <div className="sclh-options-title">Title & Logo</div>
      <div className="sclh-options-list">
        <Switch
          label="Show logo"
          shortDescription="Whether or not the logo should be shown"
          checked={title.showLogo}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            setComponentValue(componentId, 'title', {
              showLogo: e.target.checked,
            });
          }}
        />
        <Switch
          label="Show title"
          shortDescription="Whether or not the title should be shown"
          checked={title.showTitle}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            setComponentValue(componentId, 'title', {
              showTitle: e.target.checked,
            });
          }}
        />
        <Tabs
          label="Logo Size"
          id="header-logo-size"
          options={statusSizes}
          activeOption={title.logoSize}
          onChange={(value) => {
            setComponentValue(componentId, 'title', { logoSize: value });
          }}
        />
        <Tabs
          label="Title Size"
          id="header-title-size"
          options={statusSizes}
          activeOption={title.titleSize}
          onChange={(value) => {
            setComponentValue(componentId, 'title', { titleSize: value });
          }}
        />
        <Tabs
          label="Rotation"
          id="header-title-rotation"
          options={statusRotations}
          activeOption={title.rotation}
          onChange={(value) => {
            setComponentValue(componentId, 'title', { rotation: value });
          }}
        />
        <Tabs
          label="Alignment"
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
