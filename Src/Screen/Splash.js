import {StyleSheet, Text, View, Image, Animated} from 'react-native';
import React, {useEffect} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Animatable from 'react-native-animatable';
import { useDispatch } from 'react-redux';
import { addNavREf } from '../redux/actions/navigationREf';
import { globalStyles } from '../utils/GlobalStyles';
import { retrireveUserFromLocal } from '../redux/actions/userAction';
import theme from '../utils/theme';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import Global from '../Utilities/Global';

const Splash = () => {
  const navigation = useNavigation()
  const dispatch = useDispatch()
  setTimeout(() => {
    (async () => {
      try {
        const storedUserID = await AsyncStorage.getItem('UserID');
        dispatch(retrireveUserFromLocal());
        console.log(storedUserID)
        const response = await axios.get(Global.BASE_URL + `myProfile&userId=${storedUserID}`);
        const name = response?.data?.response?.name;
        const home = name ? "Home" : "Create Profile";
        const checkuserid = await axios.get(Global.BASE_URL + `checkDevice&userId=${storedUserID}`);
        console.log(checkuserid)
        if(checkuserid?.data?.response?.status!=1){
          return navigation.replace("Login")
        }
        dispatch(addNavREf("Home"));
        navigation.replace(
          storedUserID == null || storedUserID === '' ? 'Login' : home,
        );
      } catch (error) {
        console.error("Error fetching user data:", error);
        // Optionally navigate to an error screen or show an alert
      }
    })();
  }, 2500);
  
  

  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center',backgroundColor:"white"}}>
      {/* <Image source={require('../Assets/logo.png')} style={styles.logo}/> */}
      {/* <Image
        source={require('../Images/SplashBG.png')}
        style={{position: 'absolute'}}
      /> */}
      <Animatable.Image
        animation="bounceIn"
        duration={5000}
        source={require('../Images/Start_HEADER.png')}
        style={{width: '100%', height: 350, resizeMode: 'contain',borderRadius:200}}
      />
      {/* <Text style={[globalStyles.text2,{fontSize:28,color:theme.colors.primary,fontWeight:"bold"}]}>VAIDIK WORLD</Text>
      <Text style={[globalStyles.text2,{fontSize:28,color:theme.colors.primary,fontWeight:"bold"}]}>ASTROLOGY</Text> */}

      {/* <Text style={[globalStyles.text2,{fontSize:25}]}>ASTRO</Text> */}

    </View>
  );
};

export default Splash;

const styles = StyleSheet.create({
  Text: {
    fontSize: 35,
    color: '#fbb238',
    fontWeight: 'bold',
    marginTop: -25,
  },
  logo: {
    width: 300,
    height: 300,
    marginTop: -40,
  },
});
