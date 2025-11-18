import {StyleSheet, Text, View, PermissionsAndroid, Keyboard} from 'react-native';
import React, {useEffect,useState} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Login from './Src/Screen/Login';
import Splash from './Src/Screen/Splash';
import Otp from './Src/Screen/Otp';
import messaging from '@react-native-firebase/messaging';

import Profile from './Src/Screen/Profile';
import CreateProfile from './Src/Screen/CreateProfile';
// import BottomNavigationbar from './Assets/BottomNavigationbar';
import Test from './Src/Screen/Test';
import Wallet from './Src/Screen/Wallet';
import AddMoney from './Src/Screen/AddMoney';
import FreeKundli from './Src/Screen/FreeKundli';
import Kundli from './Src/Screen/Kundli';
import KundliDetails from './Src/Screen/KundliDetails';
import ChatIntakeForm from './Src/Screen/ChatIntakeForm';
import Chat from './Src/Screen/Chat';
import Accept from './Src/Screen/Accept';
import Blog from './Src/Screen/Blog';
import Review from './Src/Screen/Review';
import {UserAuthContextProvider} from './Src/context/UserAuthContext';
import SearchAstrologer from './Src/Screen/SearchAstrologer';
import BlogList from './Src/Screen/MyAccountScreens/BlogList';
import ChatWithAstrologer from './Src/Screen/MyAccountScreens/ChatWithAstrologer';
import HelpSupport from './Src/Screen/MyAccountScreens/HelpSupport';
import OrderHistory from './Src/Screen/MyAccountScreens/OrderHistory';
import Family from './Src/Utilities/Family';
import VoiceCall from './Src/Screen/VoiceCall';
import CallAccept from './Src/Screen/CallAccept';
import Payment from './Src/Screen/Payment';
import VoiceIntakeForm from './Src/Screen/VoiceIntakeForm';
import Success from './Src/Screen/Success';
import Error from './Src/Screen/Error';
import ViewChat from './Src/Screen/ViewChat';
import BottomNav from './Src/components/BottomNav';
import Home from './Src/Screen/Home';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Video from './Src/Screen/Video';
import notifee from "@notifee/react-native"
import axios from 'axios';
import Acceptpop from './Src/Screen/Acceptpop';
import Youtube from './Src/Screen/Youtube';
import CallCoket from './Src/Screen/Callcoket';
import VideoSocket from './Src/Screen/Sockerio';
import Horoscope from './Src/Screen/Horoscope';
import MyProfile from './Src/Screen/MyProfile';
import Following from './Src/Screen/Following';
import Pujalist from './Src/Screen/Pujalist';
import PujalistDetail from './Src/Screen/PujalistDetail';
import PujaCategory from './Src/Screen/PujaCategory';
import Orderhistory from './Src/Screen/Orderhistory';
import ProductDetail from './Src/Screen/store/ProductDetail';
import Stores from './Src/Screen/store/Store';
import Categorystore from './Src/Screen/store/Category';
import Address from './Src/Screen/store/Address';
import { myCart } from './Src/Screen/functions';
import Mycart from './Src/Screen/Mycart';
import { useDispatch } from 'react-redux';
import { retrireveUserFromLocal } from './Src/redux/actions/userAction';
import OrderhistoryDetail from './Src/Screen/OrderhistoryDetail';
// import Bottombar2 from './Src/Screen/BottomBarfix';
import Panchange from './Src/Screen/Panchange';
import MatchMaking from './Src/Screen/Matchmaking';
import Global from './Src/Utilities/Global';
import OrderhistoryDetailPuja from './Src/Screen/Orderpujadetail';
import { Linking } from "react-native";
import BottomNavigationbar from './Src/Screen/Bottombar';
import Call from './Src/Screen/Call';
import ChatScreen from './Src/Screen/ChatScreen';
import Puja from './Src/Screen/Puja';
import Chatlist from './Src/Screen/Chatlist';

import { StatusBar } from 'react-native';

StatusBar.setBackgroundColor('#000000'); // makes it black on Android
StatusBar.setBarStyle('light-content');  // makes icons/text white


export const openLinkInChrome = async (url) => {
    const formattedUrl = url.startsWith('http') ? url : `https://${url}`;
    const chromeUrl = `googlechrome://navigate?url=${formattedUrl}`;
    const supported = await Linking.canOpenURL(chromeUrl);
  
    if (supported) {
      await Linking.openURL(chromeUrl);
    } else {
      await Linking.openURL(formattedUrl); // Fallback to opening the URL in the default browser
    }
  };

  export const capitalizeWords = (str) => {
    return str?.split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  };

export const sendNotification = async (token, roomid, userid, myToken, type, docid) => {
  try {
    const access = await axios.get("https://radicalone.co.in/vedicastro/token.php");
    const access_token=access?.data?.access_token
    console.log(access_token)
    const user= await axios.get(Global.BASE_URL + `myProfile&userId=${userid}`)
    const notification = {
      title: 'Request',
      body: `${user?.data?.response?.name} has requested for ${type}`,
    };

    const data = {
      message: {
        token: token,
        notification: notification,
        data: {
          userId: userid,
          roomId: roomid,
          myToken: myToken,
          type: type,
          id: docid
        },
      },
    };

    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${access_token}`,
    };

    const response = await axios.post('https://fcm.googleapis.com/v1/projects/astro-d96c1/messages:send', data, { headers });
    console.log('Notification sent successfully:', response.data);
  } catch (error) {
    console.error('Error sending notification:', error.response ? error.response.data?.error?.details : error.message);
  }
  }
export const navigationRef = React.createRef()

export function navigate(name, params) {
  navigationRef.current?.navigate(name, params);
}

const Stack = createNativeStackNavigator();
const App = () => {
  const requestPermission = async () => {
    await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
    );
  };
  useEffect(() => {
    requestPermission();
  }, []);



  async function requestUserPermission() {
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
      console.log('Authorization status:', authStatus);
    }
  }
  const dispatch = useDispatch()

  useEffect(() => {
    // notifee.onForegroundEvent(async ({ type, detail }) => {
    //   // if (type === EventType.ACTION_PRESS && detail.pressAction.id) {
    //    console.log('ssss')
    //   // }
    // });
    messaging().onMessage(async remoteMessage => {
      console.log('A new FCM message arrived!', remoteMessage);
      AsyncStorage.setItem(remoteMessage?.data?.roomId,JSON.stringify(remoteMessage?.data))
      if(remoteMessage?.data?.type=='chat'){
      navigate("Chats",{data:remoteMessage?.data,docid:remoteMessage?.data?.id,RoomId:remoteMessage?.data?.roomId,type:remoteMessage?.data?.type, AstrologerId:remoteMessage?.data?.astrologerId,token:remoteMessage?.data?.token,name:remoteMessage?.data?.name,logerToken:remoteMessage?.data?.logerToken})
      }
      if(remoteMessage?.data?.type=='call'){
        navigate("CallPage",{data:remoteMessage?.data,docid:remoteMessage?.data?.id,roomId:remoteMessage?.data?.roomId,type:remoteMessage?.data?.type, AstrologerId:remoteMessage?.data?.astrologerId,token:remoteMessage?.data?.token,name:remoteMessage?.data?.name,logerToken:remoteMessage?.data?.logerToken})
        }
      if(remoteMessage?.data?.type=='video'){
      navigate("VideoPage",{data:remoteMessage?.data,docid:remoteMessage?.data?.id,roomId:remoteMessage?.data?.roomId,type:remoteMessage?.data?.type, AstrologerId:remoteMessage?.data?.astrologerId,token:remoteMessage?.data?.token,name:remoteMessage?.data?.name,logerToken:remoteMessage?.data?.logerToken})
      }  
      // navigate("AcceptPop",{data:remoteMessage?.data,docid:remoteMessage?.data?.id,RoomId:remoteMessage?.data?.roomId,type:remoteMessage?.data?.type, AstrologerId:remoteMessage?.data?.astrologerId,token:remoteMessage?.data?.token,name:remoteMessage?.data?.name,logerToken:remoteMessage?.data?.logerToken})
      // You can show an alert or process the message here
    });
    messaging().onNotificationOpenedApp(remoteMessage => {
      // navigate("Profile")

      console.log('Notification caused app to open from background state',remoteMessage);
      // alert('new meeage');
    });
    messaging()
      .getInitialNotification()
      .then(remoteMessage => {
        if (remoteMessage) {
          AsyncStorage.setItem(remoteMessage?.data?.roomId,JSON.stringify(remoteMessage?.data))
          if(remoteMessage?.data?.type=='chat'){
            navigate("Chats",{data:remoteMessage?.data,docid:remoteMessage?.data?.id,RoomId:remoteMessage?.data?.roomId,type:remoteMessage?.data?.type, AstrologerId:remoteMessage?.data?.astrologerId,token:remoteMessage?.data?.token,name:remoteMessage?.data?.name,logerToken:remoteMessage?.data?.logerToken})
            }
            if(remoteMessage?.data?.type=='call'){
              navigate("CallPage",{data:remoteMessage?.data,docid:remoteMessage?.data?.id,roomId:remoteMessage?.data?.roomId,type:remoteMessage?.data?.type, AstrologerId:remoteMessage?.data?.astrologerId,token:remoteMessage?.data?.token,name:remoteMessage?.data?.name,logerToken:remoteMessage?.data?.logerToken})
              }
            if(remoteMessage?.data?.type=='video'){
            navigate("VideoPage",{data:remoteMessage?.data,docid:remoteMessage?.data?.id,roomId:remoteMessage?.data?.roomId,type:remoteMessage?.data?.type, AstrologerId:remoteMessage?.data?.astrologerId,token:remoteMessage?.data?.token,name:remoteMessage?.data?.name,logerToken:remoteMessage?.data?.logerToken})
            }  
          // navigate("AcceptPop",{data:remoteMessage?.data,docid:remoteMessage?.data?.id,RoomId:remoteMessage?.data?.roomId,type:remoteMessage?.data?.type, AstrologerId:remoteMessage?.data?.astrologerId,token:remoteMessage?.data?.token,name:remoteMessage?.data?.name,logerToken:remoteMessage?.data?.logerToken})
        }
        // setLoading(false);
      });
          messaging().setBackgroundMessageHandler(async remoteMessage => {
            AsyncStorage.setItem(remoteMessage?.data?.roomId,JSON.stringify(remoteMessage?.data))
            if(remoteMessage?.data?.type=='chat'){
              navigate("Chats",{data:remoteMessage?.data,docid:remoteMessage?.data?.id,RoomId:remoteMessage?.data?.roomId,type:remoteMessage?.data?.type, AstrologerId:remoteMessage?.data?.astrologerId,token:remoteMessage?.data?.token,name:remoteMessage?.data?.name,logerToken:remoteMessage?.data?.logerToken})
              }
            if(remoteMessage?.data?.type=='call'){
                navigate("CallPage",{data:remoteMessage?.data,docid:remoteMessage?.data?.id,roomId:remoteMessage?.data?.roomId,type:remoteMessage?.data?.type, AstrologerId:remoteMessage?.data?.astrologerId,token:remoteMessage?.data?.token,name:remoteMessage?.data?.name,logerToken:remoteMessage?.data?.logerToken})
                }
              if(remoteMessage?.data?.type=='video'){
              navigate("VideoPage",{data:remoteMessage?.data,docid:remoteMessage?.data?.id,roomId:remoteMessage?.data?.roomId,type:remoteMessage?.data?.type, AstrologerId:remoteMessage?.data?.astrologerId,token:remoteMessage?.data?.token,name:remoteMessage?.data?.name,logerToken:remoteMessage?.data?.logerToken})
              }  
            // navigate("AcceptPop",{RoomId:remoteMessage?.data?.roomId,type:remoteMessage?.data?.type, AstrologerId:remoteMessage?.data?.astrologerId,token:remoteMessage?.data?.token,name:remoteMessage?.data?.name,logerToken:remoteMessage?.data?.logerToken,data:remoteMessage?.data})
            console.log(remoteMessage);
      });
    const fetch = async () => {
      console.log('ffff')
      const oldtoken = await AsyncStorage.getItem('token');
      if (!oldtoken) {
        const fcmtoekn = await messaging().getToken();
        if (fcmtoekn) {
          try {
            console.log('token..................', fcmtoekn);
            AsyncStorage.setItem('token', fcmtoekn);
            // const db = getDatabase();
            // const userdeviceidRef = ref(db, `devicesid/`);
            // console.log(userdeviceidRef);
            // try {
            //   push(userdeviceidRef, fcmtoekn)
            //   .then((newRef) => {
            //     console.log('String pushed successfully with key:', newRef.key);
            //   })
            //   .catch((error) => {
            //     alert("Restart the App and Clear the Cache")
            //   });
            // } catch (error) {
            //   console.error('Error pushing string:', error);
            // }
          } catch (error) {
            alert(error);
          }
        }
      } else {
        // dispactch(setFcmToken(oldtoken));
        console.log(
          'oldtoken.........................................................................',
          oldtoken,
          // currentroute,
        );
      }
    };
    requestUserPermission();
    fetch();
    dispatch(retrireveUserFromLocal());
  }, []);

  const [keypad,setkeypad]=useState(false)
  React.useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', () => {
      setkeypad(true)
    });

    const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () => {
      setkeypad(false);
    });

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);
  useEffect(() => {
    // setCurrentroute(navigationRef.current?.getCurrentRoute()?.name);
    console.log("route name", navigationRef.current?.getCurrentRoute()?.name);
  });

  console.log("route name", navigationRef.current?.getCurrentRoute()?.name);

  const granted = PermissionsAndroid.check(
    PermissionsAndroid.PERMISSIONS.CAMERA,
    PermissionsAndroid.RECORD_AUDIO,
  );
  granted
    .then(data => {
      if (!data) {
        const permissions = [
          PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
          PermissionsAndroid.PERMISSIONS.CAMERA,
        ];
        PermissionsAndroid.requestMultiple(permissions);
      }
    })
    .catch(err => {
      console.log(err.toString());
    });
    const NavbarAbsentScreensBottom = [
      "CreateAccount",
      "Login",
      "PersonalDetail",
      "Search",
      "Splash",
      "Objective",
      "UploadPhoto",
      "Chat"
    ];

    return (
      // <UserAuthContextProvider>
        <NavigationContainer ref={navigationRef}>
          <Stack.Navigator
            screenOptions={{
              headerTitleStyle: {
                fontFamily: Family.Medium,
                fontSize: 16,
              },
            }}
            initialRouteName={'Splash'}>
            <Stack.Screen name="Test" component={Test} />
            <Stack.Screen name="My Profile" component={MyProfile} />
            <Stack.Screen
              name="Blog"
              component={Blog}
              options={{headerShown: false}}
            />
                <Stack.Screen
              name="CallPage"
              component={CallCoket}
              options={{
                headerShown: false,
              }}
            />
                  <Stack.Screen
              name="VideoPage"
              component={VideoSocket}
              options={{
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="SearchAstrologer"
              component={SearchAstrologer}
              options={{
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="Success"
              component={Success}
              options={{
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="Error"
              component={Error}
              options={{
                headerShown: false,
              }}
            />
                     <Stack.Screen
              name="Store"
              component={Stores}
              options={{
                headerShown: false,
              }}
            />
                   <Stack.Screen
              name="StoreCategory"
              component={Categorystore}
              options={{
                headerShown: false,
              }}
            />
                      <Stack.Screen name="AddAddress" component={Address} options={{headerShown:false}} />
                      <Stack.Screen name="Cart" component={Mycart} options={{headerShown:false}} />
  
                      <Stack.Screen name="ProductDetail" component={ProductDetail} options={{headerShown:false}} />
            <Stack.Screen name="ViewChat" component={ViewChat} />
            <Stack.Screen name="Chat Intake Form" component={ChatIntakeForm}
                         options={{headerShown: false}}
   />
            <Stack.Screen
              name="Chats"
              component={Chat}
              options={{headerShown: false}}
            />
           
            <Stack.Screen name="Blogs" component={BlogList} />
            <Stack.Screen
              name="Chat With Astrologer"
              component={ChatWithAstrologer}
            />
            <Stack.Screen name="Help & Support" component={HelpSupport} />
            <Stack.Screen name="Following" component={Following} />
  
            <Stack.Screen name="Order History" component={Orderhistory} />
            <Stack.Screen name="Order Puja" component={OrderhistoryDetailPuja} />
  
            <Stack.Screen name="Order Detail" component={OrderhistoryDetail} />
            <Stack.Screen name="Your Kundli" options={{
                headerShown: false,
              }} component={KundliDetails} />
            <Stack.Screen name="Match Making" options={{
                headerShown: false,
              }}   component={MatchMaking} />
  
            <Stack.Screen name="Kundli" component={Kundli} />
            <Stack.Screen name="Panchang" component={Panchange}  options={{
                headerShown: false,
              }} />
  
            <Stack.Screen
              name="Accept"
              component={Accept}
              options={{
                headerShown: false,
              }}
            />
            <Stack.Screen name="Add money to wallet" component={AddMoney} />
            <Stack.Screen name="Free Kundli" component={FreeKundli} />
            <Stack.Screen name="Youtube" component={Youtube} />
  
            <Stack.Screen
              name="Splash"
              component={Splash}
              options={{
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="AcceptPop"
              component={Acceptpop}
              options={{
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="Puja"
              component={Puja}
              options={{
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="Shop"
              component={Categorystore}
              options={{
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="Chat"
              component={Chatlist}
              options={{
                headerShown: false,
              }}
            /><Stack.Screen
            name="Call"
            component={Call}
            options={{
              headerShown: false,
            }}
          /><Stack.Screen
          name="Video"
          component={Video}
          options={{
            headerShown: false,
          }}
        />
            <Stack.Screen
              name="PujaList"
              component={Pujalist}
              options={{
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="PujaListDetail"
              component={PujalistDetail}
              options={{
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="PujaCate"
              component={PujaCategory}
              options={{
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="Payment"
              component={Payment}
              options={{
                headerShown: false,
              }}
            />
            <Stack.Screen name="VoiceIntakeForm" component={VoiceIntakeForm} />
            <Stack.Screen
              name="BottomNavigationBar"
              component={BottomNavigationbar}
              options={{
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="Home"
              component={Home}
              options={{
                headerShown: false,
              }}
            />
            <Stack.Screen name="Wallet" component={Wallet} />
            <Stack.Screen
              name="Profile"
              component={Profile}
              options={{
                headerShown: false,
              }}
            />
  
            <Stack.Screen
              name="CallAccept"
              component={CallAccept}
              options={{
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="Create Profile"
              component={CreateProfile}
              options={{
                headerShown: false,
              }}
            />
  
            <Stack.Screen name="Review" component={Review} />
            <Stack.Screen
              name="Login"
              component={Login}
              options={{
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="Horoscope"
              component={Horoscope}
              options={{
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="Verify Phone"
              component={Otp}
              options={{
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="VoiceCall"
              component={VoiceCall}
              options={{
                headerShown: false,
              }}
            />
          </Stack.Navigator>
          {/* {NavbarAbsentScreensBottom.includes(navigationRef.current?.getCurrentRoute()?.name)&& <BottomNav />} */}
        </NavigationContainer>
    );
};

export default App;
