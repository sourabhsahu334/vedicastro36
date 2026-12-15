

import { View, Text, Image, ToastAndroid, Modal, TouchableWithoutFeedback, Alert, ScrollView, ActivityIndicator } from 'react-native'
import theme from '../../utils/theme';
import React, { useEffect, useState } from 'react'
import Header from '../../Assets/Header'
import { CustomButton } from '../../components/CustomButton';
import { navigate } from '../../../App';
import { globalStyles } from '../../utils/GlobalStyles';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { retrireveUserFromLocal } from '../../redux/actions/userAction';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Address from './Address';
import { http } from '../../utils/AxiosInstance';
import { startpay } from '../Phonepe';
import { logPurchase } from '../../utils/FacebookPixel';

const ProductDetail = ({route}) => {
      const data = route?.params?.data;
      console.log(data?.productId,'x');
      const [myCart,setMycart]=useState();
      const [already,setAlready]=useState(false);
      const user = useSelector((state)=>state?.user?.data);
      const [addressModal,setAddresModal]=useState(false);
      const [loading,setLoading]=useState(false)


      const placeOrder= async(addressid)=>{
        try {
                   const userid = await  AsyncStorage.getItem('UserID')
                                   setLoading(true)
              const payment = await startpay(data?.offer_price);
              if(payment && payment.status){
           const res= await axios.get("https://vaidikworldastrology.com/api/activity.php",{params:{
            method:"placeOrder",
            amount:data?.offer_price,
           productId:data?.productId,
           price:data?.offer_price,
           qty:1,
           userId:userid,
           addressId:addressid
        }});
          logPurchase(parseFloat(data?.offer_price) || 0, 'INR', { fb_content_id: data?.productId, fb_content_type: 'product' });
          navigate('Order History',{type:'shop'})
          setAddresModal(false);
          setLoading(false)

          ToastAndroid.show('Successfully ordered',ToastAndroid.SHORT)
              }
              else{
                Alert.alert('Payment not completed')
              }
   
        } catch (error) {
            console.log(error)
            setLoading(false)
            alert(JSON.stringify(error))
        }
    }
      console.log(user,'user');
      const dispatch = useDispatch();
      useEffect(()=>{
     dispatch(retrireveUserFromLocal());
      },[])

    const getdata= async()=>{
      try {
          const react= await axios.get(`https://vaidikworldastrology.com/api/activity.php?method=myCart&userId=${user}`)
          console.log(react?.data?.response,"dod");
          const temp = react?.data?.response?.find((item)=>item?.productId==data?.productId);
          console.log(temp,"te")
          if(temp){
            setAlready(true)
          }

      } catch (error) {
          console.log(data)
      }
  }
  useEffect(()=>{
  if(data){
    getdata()
  }
  },[data,user])
      const addtocart=async()=>{
        if(already){
          return navigate("Cart")
        }
        try {
          //  return console.log(data?.productId)
          const re = await axios.get(`https://vaidikworldastrology.com/api/activity.php?method=addtocart&productId=${data?.productId}&userId=${user}&qty=1&price=${data?.offer_price}`);
          console.log(re?.data);
          ToastAndroid.show('Successfully added in cart',ToastAndroid.SHORT)
          getdata()
        } catch (error) {
          console.log(error)
        }
      }
     const navigation=useNavigation()
  return (
    <View style={{flex:1,backgroundColor:"white"}}>
     {
      loading?<ActivityIndicator size={'large'} color={theme.colors.primary}/>:
      <View style={{flex:1}}>
         <Header navigation={navigation}/>
       <ScrollView style={[{padding:20,}]} contentContainerStyle={{paddingBottom:120}}>
              <Image source={{uri:data?.img}} style={{height:250,width:"100%"}}/>
       <Text style={[{marginVertical:8,marginTop:"auto",color:'black',fontSize:15,fontWeight:'bold'}]}>{data?.product_name}</Text>
       <View style={{flexDirection:"row"}}>
       <Text style={[{color:"black",textDecorationLine:"line-through"}]}>₹{data?.mrp}</Text>

<Text style={[{color:"black",marginLeft:10,fontWeight:'bold',fontSize:15}]}>₹{data?.offer_price}</Text>
       </View>
       <Text style={[{color:"black",marginTop:5,}]}>{data?.content}</Text>
    
      
       </ScrollView>
         <View style={[globalStyles.rowflex,{marginTop:"auto",position:"absolute",bottom:20,paddingHorizontal:20,backgroundColor:'white'}]}>
        <CustomButton width={"49%"} onPressfuntion={()=>addtocart()} text={already?"Go to cart":"Add to cart"} bg={theme.colors.primary}/>
        <CustomButton width={"49%"} onPressfuntion={()=>{setAddresModal(true)}} text={"Buy Now"} marginTop={"auto"} bg={'black'}/>

        </View>
       <Modal transparent={true} visible={addressModal} onRequestClose={()=>setAddresModal(false)}>
                <TouchableWithoutFeedback>
                    <View style={{flex:.3,backgroundColor:"rgba(0,0,0,.1)"}}></View>
                </TouchableWithoutFeedback>
                <Address setModal={setAddresModal} placeOrder={placeOrder}/>

            </Modal>
      </View>
     }
    </View>
  )
}

export default ProductDetail