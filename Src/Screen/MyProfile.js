import { View, Text, TouchableOpacity, ToastAndroid, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import { globalStyles } from '../utils/GlobalStyles'
import { RenderIcon } from './RenderIcon'
import { navigate, openLinkInChrome } from '../../App'
import Global from '../Utilities/Global'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useNavigation } from '@react-navigation/native'


const Buttons  = ({text,iconName,page,onPress})=>{
    return (
        <TouchableOpacity onPress={()=>page?navigate(page):onPress()} style={[globalStyles.rowflex,{marginVertical:10}]}>
        <RenderIcon iconfrom={"MaterialCommunityIcons"} iconName={iconName} iconSize={22} iconColor={"rgba(0,0,0,.8)"}/>
        <Text style={[globalStyles.text,{color:"rgba(0,0,0,.8)",marginRight:"auto",marginLeft:15}]}>{text}</Text>
        <RenderIcon iconfrom={"MaterialIcons"} iconName={"arrow-forward-ios"} iconSize={22} iconColor={"rgba(0,0,0,.8)"}/>
        </TouchableOpacity>
    )
}



const MyProfile = () => {
  const [data,setData]=useState()
  const [loading,setLoading]=useState(false)
const getProfileData = async value => {
  const userid = await  AsyncStorage.getItem('UserID')
  setLoading(true)
  return fetch(Global.BASE_URL + `myProfile&userId=${userid}`)
    .then(response => response.json())
    .then(responseJson => {
      setData(responseJson?.response);
      console.log(responseJson?.response,"sxx")
      setLoading(false)
    });
};

useEffect(()=>{
  getProfileData()
},[]);
const navigation  = useNavigation()
const logout=async()=>{
  try {
    await AsyncStorage.clear()
    navigate("Login")
    navigation.replace('Login')
    // navigate('Splash')
  } catch (error) {
    console.log(error);
  }
}
  return (
    <View style={[globalStyles.container2,{backgroundColor:"white"}]}>
        {loading?<ActivityIndicator size={'large'} color={'black'} style={{marginTop:10}}/>:<View style={[globalStyles.rowflex,{marginTop:10}]}>
        <TouchableOpacity style={{width:80,height:80,borderRadius:120,borderWidth:1,borderColor:"black",justifyContent:"center",alignItems:"center"}}>
        <RenderIcon iconfrom={"FontAwesome"} iconName={"user"} iconSize={40} iconColor={"black"}/>
        </TouchableOpacity>
        <View style={{marginRight:"auto",marginLeft:15}}>
        <Text style={[globalStyles.text]}>{data?.name||'Anonymous'}</Text>
        <Text style={[globalStyles.text2]}>{data?.mobile}</Text>
        </View>
        <TouchableOpacity onPress={()=>navigate("Create Profile")} style={{width:40,height:40,borderRadius:30,justifyContent:"center",alignItems:'center',backgroundColor:'rgba(0,0,0,.1)'}}>
        <RenderIcon iconfrom={"MaterialIcons"} iconName={"edit"} iconSize={23} iconColor={"blue"}/>
        </TouchableOpacity>
        </View>}
        <View style={{marginTop:20}}>
        {/* <Buttons page={'Add money to wallet'} text={'Wallet Balance'}   iconName={"wallet"}/> */}
        <Buttons page={'Wallet'} text={'Wallet Transaction'}   iconName={"wallet"}/>
        <Buttons page={'Order History'} text={'Order History'}   iconName={"clock-time-eight-outline"}/>


        {/* <Buttons page={''} text={'Referal Status'}         iconName={"list-status"}/> */}
        {/* <Buttons onPress={()=>ToastAndroid.show('Successfull send',ToastAndroid.SHORT)} page={''} text={'Send Feedback'}          iconName={"apple-keyboard-option"}/> */}
        <Buttons page={'Following'} text={'My Following'}   iconName={"heart-outline"}/>
        <Buttons onPress={()=>openLinkInChrome("https://vaidikworldastrology.com/privacy-policy.php")} text={'Privacy Policy'}   iconName={"web"}/>
        <Buttons  onPress={()=>openLinkInChrome("https://vaidikworldastrology.com/return-policy.php")}  text={'Return Policy'}   iconName={"web"}/>
        <Buttons onPress={()=>{openLinkInChrome("https://vaidikworldastrology.com/shipping-policy.php")}} text={'Shipping Policy'}   iconName={"web"}/>
        <Buttons onPress={()=>{openLinkInChrome("https://vaidikworldastrology.com/terms-and-condition.php")}} text={'Terms and Conditions'}   iconName={"web"}/>
        <Buttons onPress={logout} text={'Log Out'}   iconName={"logout"}/>

        </View>
    </View>
  )
}

export default MyProfile