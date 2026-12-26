import type { NotificationInputLayoutType } from '../../../../shared/types/constant/notifications';

export const SlackLayout: NotificationInputLayoutType[] = [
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
        placeholder: 'https://hooks.slack.com/services/...',
        subtitle: {
          text: 'notification.slack.tokenDescription',
          link: 'https://docs.slack.dev/messaging/sending-messages-using-incoming-webhooks/',
        },
      },
      {
        type: 'input',
        isDataField: true,
        key: 'username',
        title: 'notification.input.webhook_username',
        placeholder: 'Lunalytics',
      },
      {
        type: 'input',
        isDataField: true,
        key: 'textMessage',
        title: 'notification.input.text_message',
        placeholder: 'notification.slack.textMessagePlaceholder',
      },
    ],
  },
  {
    type: 'input',
    isDataField: true,
    key: 'channel',
    title: 'notification.input.channel',
    placeholder: '#lunalytics-alerts',
  },
];
