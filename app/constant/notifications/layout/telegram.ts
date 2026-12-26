import type { NotificationInputLayoutType } from '../../../../shared/types/constant/notifications';

export const TelegramLayout: NotificationInputLayoutType[] = [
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
        title: 'notification.input.bot_token',
        placeholder: 'notification.input.bot_token',
        subtitle: {
          text: 'notification.telegram.tokenDescription',
          link: 'https://core.telegram.org/bots/tutorial',
        },
      },
      {
        type: 'input',
        isDataField: true,
        key: 'chatId',
        title: 'notification.input.chat',
        placeholder: '12389741289',
        subtitle: {
          text: 'notification.telegram.chatIdDescription',
          link: 'https://gist.github.com/nafiesl/4ad622f344cd1dc3bb1ecbe468ff9f8a',
        },
      },
    ],
  },
  { type: 'empty' },
  {
    type: 'switch',
    isDataField: true,
    key: 'disableNotification',
    title: 'notification.input.disable_notification',
    subtitle: {
      text: 'notification.telegram.disableNotificationDescription',
    },
  },
  {
    type: 'switch',
    isDataField: true,
    key: 'protectContent',
    title: 'notification.input.protect_content',
    subtitle: {
      text: 'notification.telegram.protectContentDescription',
    },
  },
];
