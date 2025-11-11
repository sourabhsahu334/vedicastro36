import { View, Text, Image,StatusBar, TouchableOpacity } from 'react-native'
import React from 'react'
import Ionicons from 'react-native-vector-icons/Ionicons';
const Pageheader = ({navigation}) => {
  return (
    <View style={{flexDirection:'row',paddingHorizontal:16,paddingVertical:8,paddingTop:Platform.OS === "android" ? StatusBar.currentHeight-20 : 0,backgroundColor:'transparent',alignContent:'center'}}>
      {/* <Image source={require('../../assets/OIP.png')} resizeMode='contain' style={{width:60,height:60}}/> */}
      <Text style={{fontSize:22,fontWeight:'bold',color:'#dc3545',marginLeft:'33%'}}>3AM News</Text>
      <TouchableOpacity style={{marginTop:5,marginLeft:'auto'}} onPress={()=>navigation.navigate('Search')}>
        <Ionicons name="search" size={24} color="black" />
      </TouchableOpacity>
    </View>
  )
}

export default Pageheader