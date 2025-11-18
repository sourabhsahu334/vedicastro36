import {StyleSheet, Text, View, TouchableOpacity, Image} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import Colours from '../Assets/Colours';
import Family from '../Utilities/Family';
import Icon from 'react-native-vector-icons/dist/FontAwesome';
import Entypo from 'react-native-vector-icons/dist/Entypo';
import Ionicons from'react-native-vector-icons/dist/Ionicons'
import Search from 'react-native-vector-icons/dist/Ionicons';
import {UserAuthContext} from '../context/UserAuthContext';
import theme from '../utils/theme';
import { globalStyles } from '../utils/GlobalStyles';
import { http } from '../utils/AxiosInstance';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { RenderIcon } from '../Screen/RenderIcon';
import { navigate } from '../../App';
import { useIsFocused } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { setWallet } from '../redux/actions/userAction';


const Header = ({navigation, name,money}) => {
  const [ userBalance,setUserBalance]=useState()
  const focus = useIsFocused();
  const wallet = useSelector((state)=>state?.user?.wallet);
  // console.log(wallet,"wallet");
  const dispatch =useDispatch()
  const getData = async() => {
    const  value = await AsyncStorage.getItem('UserID')
    try {
      const {data} = await http.get('/', {
        params: {
          method: 'astrologerChatList',
          userId: value,
        },
      });
      // const data = response?.data
      dispatch(setWallet(data?.balance))
      // setUserBalance(data?.balance);
      console.log('sdf')
    } catch (error) {
      console.log(error,"list");
      // setData()
    }
  };
  const {User, getAstrolgerdata} = useContext(UserAuthContext);
  useEffect(() => {
    getAstrolgerdata(User);
    getData()
  }, []);

  // useEffect(()=>{
  //  setUserBalance(wallet)
  // },[wallet])

  return (
    <View style={[{backgroundColor:"white"}]}>
      <View style={styles.header}>
      <TouchableOpacity
          onPress={() => navigate('My Profile')}
          style={{marginLeft:10,zIndex:1000,backgroundColor:"rgba(0,0,0,.2)",borderRadius:8}}
          // style={[styles.headerIcons,{
          // width:28,height:28,justifyContent:"center",alignItems:"center",borderRadius:30,borderWidth:1,borderColor:"black"}]}
          >
          <Ionicons name="reorder-three" size={30} color={'black'} />
        </TouchableOpacity>
       {!name? <Image source={require('../Images/splsh.png')} style={{height:30,width:'60%',marginLeft:-30}} resizeMode='cover'/>:
        <Text style={[styles.headerText,{color:theme.colors.primary}]}>{name?.toUpperCase()}</Text>}
       
        <TouchableOpacity
          onPress={() => {
            navigate('Add money to wallet');
          }}
          style={[styles.headerIcons,{marginLeft:"auto"}]}>
          <View style={[{flexDirection:"row"}]}>
          <Text
            style={{
              color: "black",
              fontSize: 14,
              fontFamily: Family.Medium,
            }}>
            <Entypo name="wallet" size={20} color={"black"} />
          </Text>
          <View
          // onPress={() => navigation.navigate('Create Profile')}
          style={{marginHorizontal:10,justifyContent:'center',alignItems:'center',backgroundColor:"green",height:25,borderRadius:4,paddingHorizontal:5}}>
            <Text style={[globalStyles.text2,{color:"white"}]}>₹{wallet}</Text>
        </View>
          </View>

        </TouchableOpacity>
        <TouchableOpacity  onPress={()=>navigate('Cart')} style={{marginRight:10}}>
          <RenderIcon iconName={'cart'} iconfrom={"MaterialCommunityIcons"} iconSize={22} iconColor={'black'}/>
        </TouchableOpacity>

    
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  header: {
    paddingVertical: 15,
    backgroundColor: "white",
    alignItems: 'center',
    flexDirection: 'row',
  },
  headerText: {
    fontSize: 16,
    color: "black",
    marginLeft: 10,
    fontFamily: Family.Medium,
  },
  headerIcons: {
    marginLeft: 12,
  },
  headerWallet: {
    marginLeft: 'auto',
    paddingHorizontal: 10,
    alignItems: 'center',
    borderRadius: 10,
    marginRight: 8,
  },
});
