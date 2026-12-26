// import type definitions
import type {
  NotificationErrorProps,
  NotificationProps,
} from '../../shared/types/notifications';

// import node modules
import { useEffect, useReducer } from 'react';
import { useTranslation } from 'react-i18next';

// import local files
import NotificationValidators from '../../shared/validators/notifications';
import { NotificationValidatorError } from '../../shared/utils/errors';
import { createPostRequest } from '../services/axios';

const defaultInputs = {
  platform: 'Discord',
  messageType: 'basic',
};

const inputReducer = (
  state: Partial<Record<keyof NotificationProps, any>>,
  action: { key: keyof NotificationProps | 'reset'; value: any }
) => {
  if (action.key === 'reset') {
    return action.value;
  }

  if (action.key === 'platform') {
    return { [action.key]: action.value, messageType: state.messageType };
  }

  return { ...state, [action.key]: action.value };
};

const errorReducer = (
  _: Partial<Record<keyof NotificationErrorProps, any>>,
  action: { key: keyof NotificationErrorProps; value: string }
) => {
  return { [action.key]: action.value };
};

const useNotificationForm = (
  values: Partial<Record<keyof NotificationProps, any>> = defaultInputs,
  isEdit?: boolean,
  closeModal?: () => void
) => {
  const { t } = useTranslation();
  const [inputs, handleInput] = useReducer(inputReducer, values);
  const [errors, handleError] = useReducer(errorReducer, {});

  useEffect(() => {
    handleInput({ key: 'reset', value: values });
  }, [JSON.stringify(values)]);

  const handleSubmit = async (addNotification: (notification: any) => void) => {
    try {
      const validator = NotificationValidators[inputs.platform];
      if (!validator) {
        throw new Error('Invalid platform');
      }

      const result = validator(inputs);

      const path = isEdit
        ? '/api/notification/edit'
        : '/api/notification/create';

      const response = await createPostRequest(path, isEdit ? inputs : result);

      if (response.status !== 201 && response.status !== 200) {
        throw new Error(response.data.message);
      }

      addNotification(response.data);
      closeModal?.();
    } catch (error) {
      if (error instanceof NotificationValidatorError) {
        handleError({ key: error.key, value: error.message });
        return;
      }

      handleError({
        key: 'general',
        value: t('common.error.unknownErrorTryAgain'),
      });
    }
  };

  return { inputs, errors, handleInput, handleError, handleSubmit };
};

export default useNotificationForm;
