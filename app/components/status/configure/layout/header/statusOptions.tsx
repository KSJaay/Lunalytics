// import dependencies
import { useMemo } from 'react';
import { observer } from 'mobx-react-lite';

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
}: {
  componentId: string;
}) => {
  const { setComponentValue, getComponent, layoutItems } =
    useStatusPageContext();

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
      <div className="sclh-options-title">Service Status</div>
      <div className="sclh-options-list">
        <Switch
          label="Show title"
          shortDescription="Whether or not the title should be shown"
          checked={status.showTitle}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            setComponentValue(componentId, 'status', {
              showTitle: e.target.checked,
            });
          }}
        />
        <Switch
          label="Show service status"
          shortDescription="Whether or not the service status should be shown"
          checked={status.showStatus}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            setComponentValue(componentId, 'status', {
              showStatus: e.target.checked,
            });
          }}
        />
        <Tabs
          label="Title Size"
          id="header-status-title-size"
          options={statusSizes}
          activeOption={status.titleSize}
          onChange={(value) => {
            setComponentValue(componentId, 'status', { titleSize: value });
          }}
        />
        <Tabs
          label="Status Size"
          id="header-status-size"
          options={statusSizes}
          activeOption={status.statusSize}
          onChange={(value) => {
            setComponentValue(componentId, 'status', { statusSize: value });
          }}
        />

        <Tabs
          label="Alignment"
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
