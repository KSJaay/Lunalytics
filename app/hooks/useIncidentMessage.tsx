// import dependencies
import { useReducer } from 'react';
import { useTranslation } from 'react-i18next';

// import local files
import { createPostRequest } from '../services/axios';
import { incidentMessageValidator } from '../../shared/validators/incident';

interface IncidentMessageInputs {
  monitorIds: string[];
  status: 'Investigating' | 'Identified' | 'Monitoring' | 'Resolved';
  message: string;
}

const defaultInputs: IncidentMessageInputs = {
  monitorIds: [],
  status: 'Investigating',
  message: '',
};

const incidentStatusOptions = [
  { value: 'Investigating', color: 'red' },
  { value: 'Identified', color: 'yellow' },
  { value: 'Monitoring', color: 'blue' },
  { value: 'Resolved', color: 'green' },
];

export const useIncidentStatusTabs = (
  status: string | undefined,
  onChange: (status: string) => void
) => {
  const { t } = useTranslation();

  const getLabel = (value: string) =>
    t(`incident.status.${value.toLowerCase()}`, { defaultValue: value });

  const options = incidentStatusOptions.map(({ value, color }) => ({
    value: getLabel(value),
    color,
  }));

  return {
    options,
    activeOption: status ? getLabel(status) : status,
    onChange: (label: string | { value: string; color: string }) => {
      const index = options.findIndex((option) => option.value === label);

      if (index !== -1) onChange(incidentStatusOptions[index].value);
    },
  };
};

const inputReducer = (state: any, action: { key: any; value: any }) => {
  return { ...state, [action.key]: action.value };
};

const useIncidentMessage = (
  userValues: IncidentMessageInputs = defaultInputs,
  incidentId: string
) => {
  const [values, dispatch] = useReducer(inputReducer, userValues);

  const handleSubmit = async (position?: number) => {
    const result = incidentMessageValidator(values);

    if (result) {
      throw new Error(result);
    }

    const path =
      typeof position !== 'undefined'
        ? '/api/incident/messages/update'
        : '/api/incident/messages/create';

    const response = await createPostRequest(path, {
      ...values,
      incidentId,
      position,
    });

    if (response.status !== 201 && response.status !== 200) {
      throw new Error(response.data.message);
    }

    return response.data;
  };

  return { values, dispatch, handleSubmit };
};

export default useIncidentMessage;
