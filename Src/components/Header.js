import { View, Text, Image,StatusBar } from 'react-native'
import React from 'react'

const Pageheader = () => {
  return (
    <View style={{flexDirection:'row',paddingHorizontal:16,paddingVertical:3,paddingTop:Platform.OS === "android" ? StatusBar.currentHeight-20 : 0,backgroundColor:'#f9f9f9'}}>
      {/* <Image source={require('../../assets/OIP.png')} resizeMode='contain' style={{width:60,height:60}}/> */}
      <Text style={{fontSize:22,fontWeight:'bold',color:'#dc3545'}}>3AM News</Text>
    </View>
  )
}

export default Pageheader