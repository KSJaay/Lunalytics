import type { NotificationInputLayoutType } from '../../../../shared/types/constant/notifications';

export const EmailLayout: NotificationInputLayoutType[] = [
  {
    type: 'input',
    isDataField: false,
    key: 'friendlyName',
    title: 'notification.input.friendly_name',
    placeholder: 'Lunalytics',
  },
  {
    type: 'group',
    items: [
      {
        type: 'input',
        isDataField: false,
        key: 'token',
        title: 'common.hostname',
        placeholder: 'smtp.lunalytics.xyz',
        subtitle: {
          text: 'notification.email.hostnameDescription',
          link: 'https://nodemailer.com',
        },
      },
      {
        type: 'input',
        isDataField: true,
        key: 'port',
        title: 'common.port',
        placeholder: '587',
      },
    ],
  },
  {
    type: 'switch',
    isDataField: true,
    key: 'security',
    title: 'notification.input.security',
    subtitle: {
      text: 'notification.email.securityDescription',
    },
  },
  {
    type: 'group',
    items: [
      {
        type: 'input',
        isDataField: true,
        key: 'username',
        title: 'common.username',
        placeholder: 'Lunalytics',
      },
      {
        type: 'password',
        isDataField: true,
        key: 'password',
        title: 'common.password',
        placeholder: 'xxxxxxxxxxxx',
      },
      {
        type: 'input',
        isDataField: true,
        key: 'fromEmail',
        title: 'notification.input.fromEmail',
        placeholder: 'ksjaay@lunalytics.xyz',
      },
      {
        type: 'input',
        isDataField: true,
        key: 'toEmail',
        title: 'notification.input.toEmails',
        placeholder: 'ksjaay@lunalytics.xyz, example@lunalytics.xyz',
      },
      {
        type: 'input',
        isDataField: true,
        key: 'ccEmail',
        title: 'notification.input.ccEmails',
      },
      {
        type: 'input',
        isDataField: true,
        key: 'bccEmail',
        title: 'notification.input.bccEmails',
      },
    ],
  },
];
