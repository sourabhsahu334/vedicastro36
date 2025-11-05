// index.js
import { AppRegistry, Platform } from 'react-native';
import App from './App';
import notifee, { AndroidImportance } from '@notifee/react-native'; // ok on both, but we’ll only use Android APIs
import { name as appName } from './app.json';

/**
 * ANDROID-ONLY: Create a default notification channel.
 */
async function createNotificationChannelAndroid() {
  if (Platform.OS !== 'android') return;
  await notifee.createChannel({
    id: 'default',
    name: 'Default Channel',
    importance: AndroidImportance.HIGH,
  });
}

/**
 * ANDROID-ONLY: Register foreground message handler (lazy-import messaging).
 */
async function registerForegroundHandlerAndroid() {
  if (Platform.OS !== 'android') return;
  const messaging = (await import('@react-native-firebase/messaging')).default;

  messaging().onMessage(async remoteMessage => {
    console.log('📩 (FG) Android message:', remoteMessage);
    await notifee.displayNotification({
      title: remoteMessage.notification?.title,
      body: remoteMessage.notification?.body,
      android: {
        channelId: 'default',
        importance: AndroidImportance.HIGH,
        pressAction: { id: 'default' },
      },
    });
  });
}

/**
 * ANDROID-ONLY: Background message handler (must be top-level but guarded).
 * NOTE: We still define it, but only attach on Android via dynamic import.
 */
function setBackgroundHandlerAndroid() {
  if (Platform.OS !== 'android') return;

  // Wrap inside an IIFE to use dynamic import at runtime
  (async () => {
    const messaging = (await import('@react-native-firebase/messaging')).default;

    messaging().setBackgroundMessageHandler(async remoteMessage => {
      console.log('📩 (BG) Android message:', remoteMessage);
      await notifee.displayNotification({
        title: remoteMessage.notification?.title,
        body: remoteMessage.notification?.body,
        android: {
          channelId: 'default',
          importance: AndroidImportance.HIGH,
        },
      });
    });
  })();
}

/**
 * ANDROID-ONLY: Request permission + get token.
 */
async function requestFcmPermissionAndTokenAndroid() {
  if (Platform.OS !== 'android') return;
  const messaging = (await import('@react-native-firebase/messaging')).default;

  const authStatus = await messaging().requestPermission();
  const enabled =
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL;

  if (enabled) {
    const token = await messaging().getToken();
    console.log('🔑 Android FCM Token:', token);
  }
}

/**
 * Initialize notifications (Android only).
 * iOS: does nothing—no messaging import or calls.
 */
async function initializeNotifications() {
  if (Platform.OS !== 'android') return;

  await createNotificationChannelAndroid();
  await requestFcmPermissionAndTokenAndroid();
  await registerForegroundHandlerAndroid();
  setBackgroundHandlerAndroid();
}

// Run setup before app starts
initializeNotifications().catch(err => {
  console.warn('Notification init skipped/failed:', err);
});

AppRegistry.registerComponent(appName, () => App);
