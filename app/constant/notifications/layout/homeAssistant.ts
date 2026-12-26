import type { NotificationInputLayoutType } from '../../../../shared/types/constant/notifications';

export const HomeAssistantLayout: NotificationInputLayoutType[] = [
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
        type: 'input',
        isDataField: true,
        key: 'homeAssistantUrl',
        title: 'notification.input.home_assistant_url',
        placeholder: 'https://www.home-assistant.io',
        subtitle: {
          text: 'notification.homeAssistant.urlDescription',
        },
      },
      {
        type: 'input',
        isDataField: true,
        key: 'homeAssistantNotificationService',
        title: 'notification.input.notification_service',
        placeholder: 'mobile_app_<device_name>',
        subtitle: {
          text: 'notification.homeAssistant.serviceDescription',
        },
      },
      {
        type: 'password',
        isDataField: false,
        key: 'token',
        title: 'notification.input.long_lived',
        subtitle: {
          text: 'notification.homeAssistant.tokenDescription',
        },
      },
    ],
  },
];
