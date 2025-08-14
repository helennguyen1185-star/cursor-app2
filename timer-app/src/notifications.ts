import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export async function ensureNotificationPermissionAsync(): Promise<boolean> {
  if (!Device.isDevice) return false;
  const settings = await Notifications.getPermissionsAsync();
  if (settings.granted || settings.ios?.status === Notifications.IosAuthorizationStatus.PROVISIONAL) {
    return true;
  }
  const request = await Notifications.requestPermissionsAsync();
  return request.granted || request.ios?.status === Notifications.IosAuthorizationStatus.PROVISIONAL || false;
}

export async function prepareAndroidChannelAsync(): Promise<void> {
  if (Platform.OS !== 'android') return;
  await Notifications.setNotificationChannelAsync('timer-default', {
    name: 'Timers',
    importance: Notifications.AndroidImportance.DEFAULT,
    sound: 'default',
    vibrationPattern: [250, 250, 500, 250],
    lightColor: '#FF231F7C',
  });
}

export async function scheduleTimerEndNotification(label: string, secondsFromNow: number): Promise<string | undefined> {
  try {
    const id = await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Hết giờ',
        body: label ? `Hẹn giờ "${label}" đã hoàn tất` : 'Hẹn giờ đã hoàn tất',
        sound: 'default',
      },
      trigger: Platform.select({
        android: { seconds: Math.max(1, Math.ceil(secondsFromNow)), channelId: 'timer-default' } as Notifications.TimeIntervalTriggerInput,
        ios: { seconds: Math.max(1, Math.ceil(secondsFromNow)) } as Notifications.TimeIntervalTriggerInput,
        default: { seconds: Math.max(1, Math.ceil(secondsFromNow)) } as Notifications.TimeIntervalTriggerInput,
      }) as Notifications.NotificationTriggerInput,
    });
    return id;
  } catch (e) {
    return undefined;
  }
}

export async function cancelNotificationAsync(notificationId?: string): Promise<void> {
  if (!notificationId) return;
  try {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
  } catch {}
}