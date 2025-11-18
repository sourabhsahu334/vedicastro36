// import {StyleSheet, Text, View} from 'react-native';
// import React, {useEffect} from 'react';
// import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
// // import {NavigationContainer, useNavigation} from '@react-navigation/native';
// // import firestore from '@react-native-firebase/firestore';
// import ChatScreen from './ChatScreen';
// import Home from './Home';
// import Call from './Call';
// // import MyAccount from '../Src/Screen/MyAccount';
// // import Following from '../Src/Screen/Following';
// // import Profile from '../Src/Screen/Profile';
// // import AsyncStorage from '@react-native-async-storage/async-storage';
// // import HomeIcon from 'react-native-vector-icons/dist/Entypo';
// // import Chat from 'react-native-vector-icons/dist/Ionicons';
// // import Phone from 'react-native-vector-icons/dist/MaterialIcons';
// // import VideoIcon from 'react-native-vector-icons/dist/FontAwesome';
// import MaterialCommunityIcons from 'react-native-vector-icons/dist/MaterialCommunityIcons';
// import Ionicons from "react-native-vector-icons/dist/Ionicons"
// import MaterialIcons from "react-native-vector-icons/dist/MaterialIcons"
// import Family from '../Utilities/Family';
// import Video from './Video';
// import theme from '../utils/theme';
// import Puja from './Puja';
// import Categorystore from './store/Category';


// const  BottomNavigationbar = () => {
//   // const navigation = useNavigation();
 

//   const Tab = createBottomTabNavigator();
//   return (
//     <Tab.Navigator
//       initialRouteName="Home"
//       screenOptions={{
//         headerShown: false,
//         tabBarActiveTintColor: theme.colors.primary,
//         tabBarInactiveTintColor: 'gray',
//         tabBarLabelStyle: {
//           fontFamily: Family.Medium,
//           fontSize: 10,
//         },
//       }}>
//       <Tab.Screen
//         name="Home"
//         component={Home}
//         options={{
//           tabBarIcon: ({color, size}) => (
//             <Ionicons name="home-outline" size={size} color={color} />
//           ),
//         }}
//       />
//       <Tab.Screen
//         name="Chat"
//         component={ChatScreen}
//         options={{
//           tabBarIcon: ({size, color}) => (
//             <Ionicons name="chatbox-ellipses-outline" size={size} color={color} />
//           ),
//         }}
//       />
//       <Tab.Screen
//         name="Video"
//         component={Video}
//         options={{
//           tabBarIcon: ({color, size}) => (
//             <Ionicons name="videocam-outline" size={size} color={color} />
//           ),
//         }}
//       />
//       <Tab.Screen
//         name="Call"
//         component={Call}
//         options={{
//           tabBarIcon: ({color, size}) => (
//             <MaterialCommunityIcons name="phone-outline" size={size} color={color} />
//           ),
//         }}
//       />
//          <Tab.Screen
//         name="Shop"
//         component={Categorystore}
//         options={{
//           tabBarIcon: ({color, size}) => (
//             <MaterialCommunityIcons size={size} color={color} name="shopping" />
//           ),
//         }}
//       />
//       <Tab.Screen
//         name="Puja"
//         component={Puja}
//         options={{
//           tabBarIcon: ({color, size}) => (
//             <MaterialIcons size={size} color={color} name="local-fire-department" />
//           ),
//         }}
//       />
     
//     </Tab.Navigator>
//   );
// };

// export default BottomNavigationbar;

// const styles = StyleSheet.create({});

import { View, Text } from 'react-native'
import React from 'react'

const Bottombar = () => {
  return (
    <View>
      <Text>Bottombar</Text>
    </View>
  )
}

export default Bottombar