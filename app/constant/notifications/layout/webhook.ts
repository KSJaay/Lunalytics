import type { NotificationInputLayoutType } from '../../../../shared/types/constant/notifications';

export const WebhookLayout: NotificationInputLayoutType[] = [
  {
    type: 'group',
    items: [
      {
        type: 'input',
        isDataField: false,
        key: 'friendlyName',
        title: 'notification.input.friendly_name',
        placeholder: 'Lunalytics',
      },
      {
        type: 'password',
        isDataField: false,
        key: 'token',
        title: 'notification.input.webhook_url',
        placeholder: 'https://lunalytics.xyz/webhooks/example',
      },
    ],
  },
  {
    type: 'dropdown',
    isDataField: true,
    key: 'requestType',
    title: 'notification.input.request_type',
    defaultValue: 'application/json',
    options: [{ id: 'application/json' }, { id: 'form-data' }],
  },
  {
    type: 'textarea',
    isDataField: true,
    key: 'additionalHeaders',
    rows: 8,
    title: 'notification.input.additional_headers',
    subtitle: {
      text: 'notification.webhook.additionalHeadersDescription',
    },
  },
];
