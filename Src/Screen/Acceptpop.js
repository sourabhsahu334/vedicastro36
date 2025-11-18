import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'
import { globalStyles } from '../utils/GlobalStyles'
import theme from '../utils/theme'
import axios from 'axios'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { navigate, sendNotification } from '../../App'
import firestore from '@react-native-firebase/firestore';
import Global from '../Utilities/Global'
import { http } from '../utils/AxiosInstance'




const Acceptpop = ({route,navigation}) => {
    const userid = route?.params?.userid;
    const roomid= route?.params?.RoomId
    const logerToken = route?.params?.logerToken;
    const AstrologerID = route?.params?.AstrologerId;
    const docid = route?.params?.docid
    console.log(route?.params,"xxxxxi")
    const type =route?.params?.type
    const [ user , setUser]=useState();
    const fetch = async()=>{
    try {
        const user = await AsyncStorage.getItem("UserID");
        // console.log('userss',user)
        const {data}= await http.get("/",{params:{
          method:"astrologerProfile",
          astrologerId:AstrologerID,
          // userId:2
        }})
        setUser(data)
        console.log(data,"astrologer ")
    } catch (error) {
        console.log(error,'err')
    }
    }
    useEffect(()=>{
      console.log('xxxs',userid)

   if(AstrologerID){
    fetch()
   }
    },[AstrologerID]);

    const accept = async()=>{
      // const createdChatStaus = await fetch(
      //   Global.BASE_URL +
      //     `createChat&userId=${userid}&astrologerId=${AstrologerID}&roomId=${roomid}&status=ongoing`,
      // );
      // firestore().collection('chat').doc(docid).update({
      //   status: 'accepted by customer',
      //   createdAt: firestore.FieldValue.serverTimestamp(),
      // });
      const user = await AsyncStorage.getItem("UserID");

      await sendNotification(logerToken,roomid,user,"",type,docid);
      if(type=="chat"){
        navigation.replace('Chats',{userId:userid,RoomId:roomid,AstrologerId:AstrologerID});
      }
      if(type=="video"){
        navigation.replace('VideoPage',{userId:userid,roomId:roomid,AstrologerId:AstrologerID});
      }
      if(type=="call"){
        navigation.replace('CallPage',{userId:userid,roomId:roomid,AstrologerId:AstrologerID});
      }

    }


  return (
    <View style={[globalStyles.container2,{justifyContent:"center",alignItems:"center"}]}>
      {/* <Text>Acceptpop</Text> */}
      <View style={{height:250,width:330,borderRadius:20,padding:15,backgroundColor:theme.colors.Yellow,alignItems:"center",justifyContent:"space-around"}}>
        <Text style={[globalStyles.text2,{fontSize:16}]}>{type=='call'?"Call":type=='video'?"Video Call ":"Chat"} Request From {user?.response?.profileName} </Text>
        <View style={[globalStyles.rowflex]}>
            <TouchableOpacity onPress={()=>navigation.replace('Home')}  style={[styles.button]}><Text style={[globalStyles.text]}>Decline</Text></TouchableOpacity>
            <TouchableOpacity  onPress={()=>{  
                accept()
              }} style={[styles.button]}><Text style={[globalStyles.text]}>Accept</Text></TouchableOpacity> 
       </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
    button:{borderRadius:10,backgroundColor:"white",height:40,width:120,justifyContent:"center",alignItems:"center"}
})

export default Acceptpop