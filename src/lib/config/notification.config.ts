import { detectNotificationProvider } from './providers';

export const NotificationConfig = {
  defaultProvider: detectNotificationProvider(),
  channels: {
    email: {
      enabled: true,
      sender: 'noreply@elitestay.com',
      support: 'support@elitestay.com',
    },
    push: {
      enabled: false,
    },
    sms: {
      enabled: false,
    },
    inApp: {
      enabled: true,
    },
  },
};
