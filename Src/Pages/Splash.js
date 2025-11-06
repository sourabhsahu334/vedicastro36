import {StyleSheet, Text, View, Image, Animated} from 'react-native';
import React, {useEffect} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Animatable from 'react-native-animatable';
// import { useDispatch } from 'react-redux';
// import { addNavREf } from '../redux/actions/navigationREf';
// import 
// import { retrireveUserFromLocal } from '../redux/actions/userAction';
// import theme from '../utils/theme';

const Splash = ({navigation}) => {
  // const dispatch = useDispatch()
  setTimeout(async UserID => {
    const json = await AsyncStorage.getItem('user');
        const user = json ? JSON.parse(json) : null;
         if(user){
          return navigation.replace("Welcome");
        }else{
          navigation.replace('Welcome')
         }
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
        source={require('../../assets/OIP.png')}
        style={{width: '70%', height: 250, resizeMode: 'contain',borderRadius:200}}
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
