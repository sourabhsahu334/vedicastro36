import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TextInput,
  Image,
  TouchableOpacity,
  BackHandler,
  ScrollView,
  Keyboard,
  ActivityIndicator,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import Colours from '../Assets/Colours';
import Icon from 'react-native-vector-icons/dist/FontAwesome';
import {useNavigation} from '@react-navigation/native';
import Family from '../Utilities/Family';
import theme from '../utils/theme';
import { CustomButton } from '../components/CustomButton';
import { navigate } from '../../App';
import AsyncStorage from '@react-native-async-storage/async-storage';

const GLOBAL = require('../Utilities/Global');

const Login = ({navigation}) => {
  const [mobile, setmobile] = useState('');
  // const Navigation = useNavigation();
  const [ loading,setLoading]=useState()

  // useEffect(() => {
  //   const unsuscribe = Navigation.addListener('beforeRemove', e => {
  //     e.preventDefault();
  //     BackHandler.exitApp();
  //   });
  //   return unsuscribe;
  // }, [Navigation]);

  const Submit = async () => {
    const user = await AsyncStorage.getItem('UserID')
    if(user){
      return
    }
    if (mobile.length == 10) {
      setLoading(true)
      return fetch(
        GLOBAL.BASE_URL + `login&mobile=${encodeURIComponent(mobile)}`,
      )
        .then(response => response.json())
        .then(responseJson => {
          if (responseJson.response.status == 1) {
            const otps = responseJson.response.otp;
            console.log(otps, 'otp');
            setLoading(false)

            // alert(`Your Otp ${otps}`);
            navigate('Verify Phone', {
              number: mobile,
              profile: responseJson.response.profile,
            });
          } else if (responseJson.response.status == 2) {
            const otps = responseJson.response.otp;
            setLoading(false)
            console.log(otps, 'otp');
            // alert(`Your Otp ${otps}`);

            navigate('Verify Phone', {
              number: mobile,
              profile: responseJson.response.profile,
            });
          }
        })
        .catch(error => {
          console.log(error, 'eer');
        });
    } else {
      alert('Please enter valid mobile number');
    }
  };
  //----------------

  
  const [keypad,setkeypad]=useState(false)
  React.useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', () => {
      setkeypad(true);
    });
  
    const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () => {
      setkeypad(false);
  
      // Call Submit if mobile number has exactly 10 digits
      if (mobile.length === 10) {
        Submit();
      }
    });
  
    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, [mobile]); // Add 'mobile' as a dependency
  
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

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: theme.colors.primary}}>
      <ScrollView contentContainerStyle={{flexGrow: 1, justifyContent: 'space-between',paddingBottom:keypad?120:0}}>
        <View style={{flex: 1, alignItems: 'center'}}>
          <View style={styles.logoBox}>
            <Image
              source={require('../Images/AstroLogo.jpg')}
              style={styles.LogoImage}
            />
            <View style={styles.offerbox}>
              <Text
                style={{
                  color: Colours.black,
                  fontFamily: Family.Medium,
                  fontSize: 13.5,
                }}>
                First Chat with Astrologer in only Rs 10!
              </Text>
            </View>
          </View>
          <View style={styles.InputTeXtBox}>
            <Text style={styles.nineoneText}>+91</Text>
            <TextInput
              placeholder="Mobile Number"
              maxLength={10}
              style={styles.TextInput}
              keyboardType={'numeric'}
              value={mobile}
              onChangeText={e => setmobile(e)}
              type="text"
              placeholderTextColor={'gray'}
            />
          </View>
         { loading?<ActivityIndicator style={{marginTop:10}} size={'large'} color={"black"}/>:<CustomButton
            onPressfuntion={Submit}
            text="Send OTP"
            bg="black"
            textColor="white"
            marginTop={20}
            width="45%"
          />}
          <Text style={[styles.PolicyText, {fontSize: 13.5, color: 'white'}]}>
            By signing up, you agree to our Terms of use and Privacy Policy
          </Text>
        </View>
        {!keypad&&<View style={[styles.BottomStatsContainer, {backgroundColor: 'white'}]}>
          <View style={styles.BottomStatsBox}>
            <View style={{justifyContent: 'center', alignItems: 'center'}}>
              <Text style={styles.BottomStats}>100%</Text>
              <Text style={{color: 'black'}}>Privacy</Text>
            </View>
          </View>
          <View style={styles.BottomStatsBox}>
            <Text style={styles.BottomStats}>250+ Astrologer</Text>
          </View>
          <View>
            <Text style={styles.BottomStats}>1K+ Customer</Text>
          </View>
        </View>}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Login;

const styles = StyleSheet.create({
  logoBox: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 280,
    backgroundColor: 'white',
    width: '100%',
  },
  LogoImage: {
    height: 200,
    width: 200,
    borderRadius: 100,
    position: 'absolute',
  },
  InputTeXtBox: {
    backgroundColor: Colours.GrayColor,
    color: Colours.black,
    width: '80%',
    marginTop: 70,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    justifyContent: 'flex-start',
  },
  TextInput: {
    flex: 1,
    fontSize: 14,
    paddingLeft: 20,
    fontFamily: Family.Medium,
    color: Colours.black,
    backgroundColor: 'white',
    borderWidth: 0.5,
    borderColor: 'rgba(0,0,0,.5)',
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
  },
  offerbox: {
    backgroundColor: 'white',
    width: '80%',
    height: 40,
    marginTop: 'auto',
    marginBottom: -20,
    borderColor: 'rgba(0,0,0,.1)',
    borderWidth: 2,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nineoneText: {
    backgroundColor: 'white',
    height: '100%',
    width: 50,
    color: 'black',
    textAlign: 'center',
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
    fontSize: 14,
    paddingVertical: 10.5,
    fontFamily: Family.Medium,
    borderWidth: 0.5,
    borderColor: 'rgba(0,0,0,.5)',
  },
  PolicyText: {
    color: Colours.black,
    textAlign: 'center',
    top: 30,
    width: '70%',
    fontSize: 10,
    fontFamily: Family.Medium,
  },
  BottomStats: {
    fontSize: 15,
    width: 90,
    color: 'black',
    opacity: 0.7,
    textAlign: 'center',
    fontFamily: Family.Medium,
  },
  BottomStatsBox: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  BottomStatsContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
});
