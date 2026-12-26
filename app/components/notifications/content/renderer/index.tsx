// import type definitions
import type {
  NotificationErrorProps,
  NotificationProps,
} from '../../../../../shared/types/notifications';
import type {
  NotificationInputInputType,
  NotificationInputLayoutType,
} from '../../../../../shared/types/constant/notifications';

// import dependencies
import { useTranslation } from 'react-i18next';

// import local files
import { getNotificationComponent } from './components';
import * as NotificationPlatformContent from '../../../../constant/notifications/layout';

const NotificationRenderer = ({
  inputs,
  errors,
  handleInput,
  isEdit = false,
}: {
  inputs: NotificationProps;
  errors: NotificationErrorProps;
  handleInput: (value: any) => void;
  isEdit: boolean;
}) => {
  const { t } = useTranslation();

  const componentOnclick = (
    value: string | number | boolean,
    key: string,
    isDataField: boolean | undefined
  ) => {
    if (isDataField) {
      handleInput({ key: 'data', value: { ...inputs.data, [key]: value } });
    } else {
      handleInput({ key, value });
    }
  };

  const components = inputs && NotificationPlatformContent[inputs?.platform];

  if (!components) {
    return null;
  }

  const Content = components.map(
    (component: NotificationInputLayoutType, index: number) => {
      if (component.type === 'group') {
        return (
          <div
            className={isEdit ? 'notification-content-container' : ''}
            key={'group-' + index}
          >
            {component.items.map((component) => {
              if (component.type === 'empty') {
                return null;
              }

              const value = getValue(
                component.isDataField ? inputs.data : inputs,
                component.key
              );
              return getNotificationComponent(
                component,
                value,
                getError(errors, component.key),
                componentOnclick,
                isEdit,
                t
              );
            })}
          </div>
        );
      }

      if (component.type === 'empty') {
        return null;
      }

      const inputComponent: NotificationInputInputType = component;
      const value = getValue(
        inputComponent.isDataField ? inputs.data : inputs,
        inputComponent.key
      );

      return getNotificationComponent(
        inputComponent,
        value,
        getError(errors, inputComponent.key),
        componentOnclick,
        isEdit,
        t
      );
    }
  );

  return Content;
};

const getValue = <T extends object>(
  source: T,
  key: string
): string | number | boolean | undefined => {
  const value = source?.[key as keyof T];
  return typeof value === 'string' ||
    typeof value === 'number' ||
    typeof value === 'boolean'
    ? value
    : undefined;
};

const getError = <T extends object>(
  errors: T,
  key: string
): string | undefined => {
  const value = errors?.[key as keyof T];
  return typeof value === 'string' ? value : undefined;
};

export default NotificationRenderer;
