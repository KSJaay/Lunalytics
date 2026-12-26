import type { NotificationInputLayoutType } from '../../../../shared/types/constant/notifications';

export const PushoverLayout: NotificationInputLayoutType[] = [
  {
    type: 'group',
    items: [
      {
        type: 'input',
        key: 'friendlyName',
        title: 'notification.input.friendly_name',
        placeholder: 'Lunalytics',
      },
      {
        type: 'password',
        isDataField: true,
        key: 'userKey',
        title: 'notification.input.userKey',
        placeholder: 'xxxxxxxxxxxxxxxx',
      },
      {
        type: 'password',
        key: 'token',
        title: 'notification.input.applicationToken',
        placeholder: 'xxxxxxxxxxxxxxxx',
      },
      {
        type: 'input',
        isDataField: true,
        key: 'device',
        title: 'notification.input.device',
      },
    ],
  },
  {
    type: 'dropdown',
    isDataField: true,
    key: 'priority',
    title: 'notification.input.priority',
    defaultValue: '0',
    options: [
      { id: '-2' },
      { id: '-1' },
      { id: '0' },
      { id: '1' },
      { id: '2' },
    ],
  },
  {
    type: 'number',
    isDataField: true,
    key: 'ttl',
    title: 'notification.input.messageTtl',
  },
];
