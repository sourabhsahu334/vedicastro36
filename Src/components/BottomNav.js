import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import theme from "../utils/theme.js";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useDispatch, useSelector } from 'react-redux';
import React from 'react';
import { useIsFocused } from '@react-navigation/native';
import { addNavREf } from '../redux/actions/navigationREf.js';
import FontAwesome from 'react-native-vector-icons/FontAwesome5';
import Fontist from 'react-native-vector-icons/Fontisto.js';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { navigate } from '../../App.js';
import { globalStyles } from '../utils/GlobalStyles.js';
import { useRoute } from '@react-navigation/native';

const styles = StyleSheet.create({
  bottomNavContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: '100%',
  },
  iconText: {
    fontSize: 10,
  },
  bottomNav: {
    backgroundColor: theme.colors.white,
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 20,
    height: 70, // increased height to allow space for labels
    paddingTop: 5,
    position: 'relative',
  },
  tabContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomNavOptions: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 40,
    height: 40,
    backgroundColor: theme.colors.white,
    borderRadius: 30,
  },
  bottomNavOptionactives2: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 40,
    height: 40,
    backgroundColor: theme.colors.primaryOpacity,
    borderRadius: 30,
    elevation: 1,
  },
  bottomNavIcons: {
    color: theme.colors.bg,
  },
  bottomNavText: {
    color: theme.colors.secondaryDark,
    fontSize: 10,
    fontFamily: 'Montserrat_500Medium',
    marginTop: 2,
  },
  // ... other styles remain unchanged
});

const BottomNav = () => {
  const nav = useSelector(({ nav }) => nav?.nav);
  const dispatch = useDispatch();
  const focus = useIsFocused();
  const route = useRoute();

  React.useEffect(() => {
    const validTabs = ['Home', 'Chat', 'Video', 'Call', 'Shop', 'Puja'];
    if (focus && validTabs.includes(route.name)) {
      dispatch(addNavREf(route.name));
    }
  }, [focus, route.name]);

  return (
    <View style={styles.bottomNavContainer}>
      <View style={styles.bottomNav}>
        {/* Home Tab */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={nav === 'Home' ? styles.bottomNavOptionactives2 : styles.bottomNavOptions}
            activeOpacity={0.5}
            onPress={() => {
              navigate('Home');
              dispatch(addNavREf("Home"));
            }}
          >
            <MaterialIcons
              name="home"
              size={24}
              style={{
                ...styles.bottomNavIcons,
                color: nav === 'Home' ? theme.colors.primary : theme.colors.background,
              }}
            />
          </TouchableOpacity>
          <Text style={styles.bottomNavText}>Home</Text>
        </View>

        {/* Chat Tab */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={nav === "Chat" ? styles.bottomNavOptionactives2 : styles.bottomNavOptions}
            activeOpacity={0.5}
            onPress={() => {
              navigate('Chat');
              dispatch(addNavREf("Chat"));
            }}
          >
            <Ionicons
              name="chatbox-ellipses-outline"
              size={24}
              style={{
                ...styles.bottomNavIcons,
                color: nav === 'Chat' ? theme.colors.primary : theme.colors.background,
              }}
            />
          </TouchableOpacity>
          <Text style={styles.bottomNavText}>Chat</Text>
        </View>

        {/* Video Tab */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={nav === "Video" ? styles.bottomNavOptionactives2 : styles.bottomNavOptions}
            activeOpacity={0.5}
            onPress={() => {
              navigate('Video');
              dispatch(addNavREf("Video"));
            }}
          >
            <Ionicons
              name="videocam-outline"
              size={24}
              style={{
                ...styles.bottomNavIcons,
                color: nav === 'Video' ? theme.colors.primary : theme.colors.background,
              }}
            />
          </TouchableOpacity>
          <Text style={styles.bottomNavText}>Video</Text>
        </View>

        {/* Call Tab */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={nav === "Call" ? styles.bottomNavOptionactives2 : styles.bottomNavOptions}
            activeOpacity={0.5}
            onPress={() => {
              navigate('Call');
              dispatch(addNavREf("Call"));
            }}
          >
            <MaterialCommunityIcons
              name="phone-outline"
              size={24}
              style={{
                ...styles.bottomNavIcons,
                color: nav === 'Call' ? theme.colors.primary : theme.colors.background,
              }}
            />
          </TouchableOpacity>
          <Text style={styles.bottomNavText}>Call</Text>
        </View>

        {/* Shop Tab */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={nav === 'Shop' ? styles.bottomNavOptionactives2 : styles.bottomNavOptions}
            activeOpacity={0.5}
            onPress={() => {
              navigate('Shop');
              dispatch(addNavREf("Shop"));
            }}
          >
            <MaterialCommunityIcons
              name="shopping"
              size={24}
              style={{
                ...styles.bottomNavIcons,
                color: nav === 'Shop' ? theme.colors.primary : theme.colors.background,
              }}
            />
          </TouchableOpacity>
          <Text style={styles.bottomNavText}>Shop</Text>
        </View>

        {/* Puja Tab */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={nav === "Puja" ? styles.bottomNavOptionactives2 : styles.bottomNavOptions}
            activeOpacity={0.5}
            onPress={() => {
              navigate('Puja');
              dispatch(addNavREf("Puja"));
            }}
          >
            <MaterialIcons
              name="local-fire-department"
              size={24}
              style={{
                ...styles.bottomNavIcons,
                color: nav === 'Puja' ? theme.colors.primary : theme.colors.background,
              }}
            />
          </TouchableOpacity>
          <Text style={styles.bottomNavText}>Puja</Text>
        </View>
      </View>
    </View>
  );
};

export default BottomNav;
