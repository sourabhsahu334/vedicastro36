/**
 * @format
 */

import {AppRegistry, StatusBar, Platform, View} from 'react-native';
import   App, { navigate } from './App.js';
import {name as appName} from './app.json';
import messaging from '@react-native-firebase/messaging';
import { Provider } from 'react-redux';
import store from './Src/redux/store';
import notifee ,{EventType} from "@notifee/react-native"
import { UserAuthContextProvider } from './Src/context/UserAuthContext.js';
// import RNUxcam from 'react-native-ux-cam';

// ✅ NEW: Safe area provider to guard top/bottom insets globally
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';


// import App from './Video';

async function onMessageReceived(message) {
  const channelId = await notifee.createChannel({
    id: 'default',
    name: 'Default Channel',
  });
  notifee.displayNotification({
    title: 'Notification',
    body: message?.notification?.body || "Astrologer accepeted your request",
    android: {
      channelId,
      // actions: [
      //   {
      //     title: 'Yes',
      //     pressAction: {
      //       id: 'yes',
      //       mainComponent: 'Default Channel',
      //     },
      //   },
      //   {
      //     title: 'No',
      //     pressAction: {
      //       id: 'no',
      //     },
      //   },
      // ],
    },
  });
}

notifee.onForegroundEvent(async ({ type, detail }) => {
  if (type === EventType.ACTION_PRESS &&  detail.pressAction.id=="yes") {
    console.log(detail?.pressAction,EventType.ACTION_PRESS,type)
    navigate("Profile",{AstrologerId:5})
  }
});
notifee.onBackgroundEvent(async ({ type, detail }) => {
  // if (type === EventType.ACTION_PRESS && detail.pressAction.id) {
  console.log(detail?.notification?.data?.id,detail)
  navigate("Profile",{AstrologerId:5,})
  // }
});

messaging().onMessage(onMessageReceived);
messaging().setBackgroundMessageHandler(onMessageReceived);

// ✅ NEW: One-time global guard component to apply safe-area padding
function EdgeToEdgeGuard({children}) {
  const insets = useSafeAreaInsets();
  return (
    <View style={{flex: 1, paddingTop: insets.top, paddingBottom: insets.bottom}}>
      {children}
    </View>
  );
}

const ReduxWrap =()=>( // <— kept same name
  <Provider store={store}>
    <UserAuthContextProvider>
      {/* ✅ NEW: Provide safe area context once for whole app */}
      <SafeAreaProvider>
        {/* ✅ NEW: Make status bar opaque so content doesn't slide underneath */}
       <StatusBar
  translucent={false}
  backgroundColor="#000000"
  barStyle="light-content"
/>

        {/* ✅ NEW: Global top/bottom inset padding */}
        <EdgeToEdgeGuard>
          <App/>
        </EdgeToEdgeGuard>
      </SafeAreaProvider>
    </UserAuthContextProvider>
  </Provider>
)

AppRegistry.registerComponent(appName, () => ReduxWrap);
