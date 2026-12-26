// import dependencies
import { useContext, createContext, useState, useLayoutEffect } from 'react';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';

// import local files
import { setupData, setupPages } from '../../shared/data/setup';
import setupValidators from '../../shared/validators/setup';

interface SetupFormInputs extends Record<string, string> {
  email: string;
  username: string;
  password: string;
  confirmPassword: string;
  databaseType: string;
  databaseName: string;
  websiteUrl: string;
  migrationType: string;
  retentionPeriod: string;
}

interface SetupFormValues {
  inputs: SetupFormInputs;
  errors: Record<string, string>;
}

interface SetupInputEvent {
  target: {
    id: string;
    value: string;
  };
}

interface SetupFormContextProps {
  errors: Record<string, string>;
  inputs: SetupFormInputs;
  page: (typeof setupData)[string];
  handlePageChange: (
    pageName: string,
    preSubmit?: (
      isBasic: string,
      inputs: Record<string, any>
    ) => Promise<void>
  ) => Promise<unknown>;
  handleBack: () => void;
  handleInput: (event: SetupInputEvent) => Promise<void>;
  setErrors: (errors: Record<string, string>) => void;
}

const SetupFormStateContext = createContext<SetupFormContextProps | null>(null);
export const SetupFormStateProvider = SetupFormStateContext.Provider;
const useSetupFormContext = () => {
  const context = useContext(SetupFormStateContext);
  if (!context) {
    throw new Error('useSetupFormContext must be used within SetupForm');
  }
  return context;
};

export const useSetup = (
  defaultValues: SetupFormValues = {
    inputs: {
      email: '',
      username: '',
      password: '',
      confirmPassword: '',
      databaseType: 'better-sqlite3',
      databaseName: 'lunalytics',
      websiteUrl: '',
      migrationType: 'automatic',
      retentionPeriod: '6m',
    },
    errors: {},
  }
) => {
  const { t } = useTranslation();
  const [values, setValues] = useState(defaultValues);
  const [page, setPage] = useState(setupData[setupPages.EMAIL_FORM]);

  useLayoutEffect(() => {
    let url = `${window.location.protocol}//${window.location.hostname}`;

    if (window.location.port) {
      url += `:${window.location.port}`;
    }

    setValues((prev) => ({
      ...prev,
      inputs: { ...prev.inputs, websiteUrl: url },
    }));
  }, []);

  const handleInput = async (event: SetupInputEvent) => {
    const { id, value } = event.target;

    return setValues((prev) => ({
      ...prev,
      inputs: { ...prev.inputs, [id]: value?.trim() },
    }));
  };

  const setErrors = (errors: Record<string, string>) => {
    return setValues((prev) => ({
      ...prev,
      errors: { ...prev.errors, ...errors },
    }));
  };

  const handlePageChange = async (
    pageName: string,
    preSumbit?: (isBasic: string, inputs: Record<string, any>) => Promise<void>
  ) => {
    if (preSumbit) {
      if (typeof preSumbit !== 'function') {
        throw new Error('preSumbit must be a function');
      }

      try {
        const isBasic = page.name === 'type' ? 'basic' : 'advanced';
        await preSumbit(isBasic, values.inputs);
      } catch (error: any) {
        if (error?.status === 400 && error?.response?.data) {
          return setErrors(error?.response?.data);
        }

        return toast.error(t('setup.error.userAndConfig'));
      }
    }

    let error = false;

    if (page.required) {
      for (let key of page.required) {
        const validator = setupValidators[key];
        if (!validator) {
          throw new Error(`Missing setup validator for "${key}"`);
        }
        const isInvalid = validator(
          values.inputs[key],
          setErrors,
          values.inputs.password
        );

        if (isInvalid) {
          error = true;
          break;
        }
      }
    }

    if (error) {
      return;
    }

    if (setupData[pageName]) {
      return setPage(setupData[pageName]);
    }
  };

  const handleBack = () => {
    if (page.prev && setupData[page.prev]) {
      setPage(setupData[page.prev]);
    }
  };

  return {
    errors: values.errors,
    inputs: values.inputs,
    page,
    handlePageChange,
    handleBack,
    handleInput,
    setErrors,
  };
};

export default useSetupFormContext;
