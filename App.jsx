import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Log from './Src/Pages/Login';
import Hom from './Src/Pages/Home';
import Welcome from './Src/Pages/Welcome';
// Screens
// import Home from './Src/Pages/Home';
import Splash from './Src/Pages/Splash';
// import Name from './Src/Pages/Name';
// import Sitesummary from './Src/Pages/Sitesummary';
// import CreateSite from './Src/Pages/CreateSite';
// import SummaryDetail from './Src/Pages/SummaryDetail';
// import TueWell from './Src/Pages/TueWell';
// import TubewellForm from './Src/Pages/Tubeform';
// import GIS from './Src/Pages/GIS';
// import Tubedetail from './Src/Pages/Tubedetail';
// import TubeDetail2 from './Src/Pages/TubeDetail2';
// on';
// import Profxssilebr from './Src/Pages/Profilebr';
// import BrowserPage from './Src/Pages/Browser';
import theme from './utils/theme';
import HomeScreen from './Src/Pages/Home';
import NewsDetailScreen from './Src/Pages/Detailpage';
import Flashnews from './Src/Pages/Flashnews';
import About from './Src/Pages/About';
import Search from './Src/Pages/Search';
const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

/** Bottom tabs for Main + Notification */
function MainTabs() {
    const [user, setUserState] = useState(null);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        // header: (props) => (
        //   <AppHeader
        //     user={user}
        //     onPressNotifications={() => navigation.getParent()?.navigate('Notifications')}
        //     onPressEmergency={() => navigation.getParent()?.navigate('Emergency')}
        //   />
        // ),
        headerShown: false,
        // tabBarShowLabel:false,
        tabBarStyle: { backgroundColor: 'white' },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor:'gray',
        tabBarLabelStyle: { fontSize: 12 ,},
        tabBarIcon: ({ focused, color, size }) => {
          let icon = 'home-outline';
          if (route.name === 'Main') icon = focused ? 'newspaper' : 'newspaper-outline';
          if (route.name === 'Notification') icon = focused ? 'notifications' : 'notifications-outline';
          if (route.name === 'About') icon = focused ? 'person' : 'person-outline';
          if (route.name === 'Flashnews') icon = focused ? 'flash' : 'flash-outline';
          return <Ionicons name={icon} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Main"
        component={Hom}
        options={{ tabBarLabel: 'News' }}
      />
     
     <Tab.Screen
        name="Flashnews"
        component={Flashnews}
        options={{ tabBarLabel: 'Flash' }}
      />
  <Tab.Screen
        name="About"
        component={About}
        options={{ tabBarLabel: 'Personalise' }}
      />
      {/* <Tab.Screen
        name="Notification"
        component={Notification}
        options={{ tabBarLabel: 'Notifications' }}
      />
      <Tab.Screen
        name="Profilebr"
        component={Profilebr}
        options={{ tabBarLabel: 'Profile' }}
      /> */}
    </Tab.Navigator>
  );
}

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash">
        <Stack.Screen options={{ headerShown: false }} name="Splash" component={Splash} />
                <Stack.Screen options={{ headerShown: false }} name="OTP" component={Log} />
                <Stack.Screen options={{ headerShown: false }} name="Home" component={HomeScreen} />
                                <Stack.Screen options={{ headerShown: false }} name="Welcome" component={Welcome} />
      <Stack.Screen options={{ headerShown: false }} name="Search" component={Search} />
                <Stack.Screen options={{ headerShown: false }} name="Detailpage" component={NewsDetailScreen} />

        {/* <Stack.Screen options={{ headerShown: false }} name="Profile" component={UserProfile} />
        <Stack.Screen options={{ headerShown: false }} name="Home" component={Home} />
        <Stack.Screen options={{ headerShown: false }} name="Browser" component={Browerpage} /> */}
        {/* <Stack.Screen options={{ headerShown: false }} name="Name" component={Name} /> */}

        {/* 👇 Use this single Stack screen to show the bottom tabs */}
        <Stack.Screen options={{ headerShown: false }} name="Tabs" component={MainTabs} />

    
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
