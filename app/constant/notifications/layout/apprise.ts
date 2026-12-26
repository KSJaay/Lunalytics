import type { NotificationInputLayoutType } from '../../../../shared/types/constant/notifications';

export const AppriseLayout: NotificationInputLayoutType[] = [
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
        title: 'notification.input.appriseWebhookUrl',
        placeholder: 'https://apprise.lunalytics.xyz/notify',
      },
      {
        type: 'input',
        isDataField: true,
        key: 'urls',
        title: 'notification.input.notificationUrls',
        placeholder:
          'discord://webhook_id/webhook_token, pushover://user_key/app_token',
        subtitle: {
          text: 'notification.apprise.urlsDescription',
          link: 'https://github.com/caronc/apprise-api',
        },
      },
    ],
  },
];
