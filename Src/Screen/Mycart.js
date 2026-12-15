import { View, Text, FlatList, Image, TouchableOpacity, Modal, ToastAndroid, TouchableWithoutFeedback, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import { myCart } from './functions';
import { http } from '../utils/AxiosInstance';
import axios from 'axios';
import { globalStyles } from '../utils/GlobalStyles';
import { RenderIcon } from './RenderIcon';
import { CustomButton } from '../components/CustomButton';
import Address from './store/Address';
import { useSelector } from 'react-redux';
import Header from '../Assets/Header';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { navigate } from '../../App';
import theme from '../utils/theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { startpay } from './Phonepe';
import { logPurchase } from '../utils/FacebookPixel';
// import AsyncStorage from '@react-native-async-storage/async-storage';

const Mycart = () => {

    const [data,setData]=useState();
    const [addressModal,setAddresModal]=useState(false);
    const user = useSelector((state)=>state?.user?.data);
    console.log(user,"user");

    const getdata= async()=>{

        try {
            const userid = await  AsyncStorage.getItem('UserID')
           console.log(userid,'dx')
            const {data}= await axios.get(`https://vaidikworldastrology.com/api/activity.php?method=myCart&userId=${userid}`)
            console.log(data,"dix");
            setData(data?.response);
        } catch (error) {
            console.log(data)
        }
    }
    const focus = useIsFocused()
    useEffect(()=>{
    getdata()
    },[focus]);
    // const user = useSelector((state)=>state?.user?.data);

    const delatecart= async(id)=>{
        try {
            const userid = await  AsyncStorage.getItem('UserID')

            const data= await axios.get(`https://vaidikworldastrology.com/api/activity.php?method=deleteCart&userId=${userid}&productId=${id}`);
            console.log(data?.data);
            getdata()
        } catch (error) {
            console.log(error)
        }
    }
    const totalPrice =data?.length&& data?.reduce((acc, item) => {
        const unitPrice = parseFloat(item?.unitPrice || 0); // Ensure price is a valid number
        return acc + unitPrice;
      }, 0);


    const navigation=useNavigation();


    const placeOrder= async(addressid)=>{
        try {
                   const userid = await  AsyncStorage.getItem('UserID')

              console.log(totalPrice,data?.map((item)=>{return item?.productId})?.toString())
                            const payment = await startpay(totalPrice);
              if(payment && payment.status){
 const res= await axios.get("https://vaidikworldastrology.com/api/activity.php/",{params:{
                method:"placeOrder",
                amount:totalPrice,
               productId:data?.map((item)=>{return item?.productId})?.toString(),
               price:data?.map((item)=>{return item?.unitPrice})?.toString(),
               qty:data?.map((item)=>{return 1})?.toString(),
               userId:userid,
               addressId:addressid
            }});
            console.log(res?.data,'dd');
            logPurchase(totalPrice, 'INR', { fb_content_type: 'product' });
            setAddresModal(false);
            getdata();
            navigate('Order History',{type:'shop'})
            ToastAndroid.show('Successfully ordered',ToastAndroid.SHORT)
              }else{
                                Alert.alert('Payment not completed')
                
              }
           
        } catch (error) {
            console.log(error)
        }
    }
      return (
    <View style={[globalStyles.container3]}>
        <Header navigation={navigation} name={'My Cart'}/>
        {!data?.length>0&&<Text style={[globalStyles.text]}>No Data Available</Text>}
        <FlatList contentContainerStyle={{paddingBottom:50}} data={data} renderItem={({item})=>(
            <View style={[globalStyles.box,{justifyContent:"space-between"}]}>
                <Image source={{uri:item?.img}} style={{height:40,width:40,borderRadius:40}}/>
                <View style={{marginRight:"auto",marginLeft:20}}>
                    <Text style={[globalStyles.text]}>{item?.productName}</Text>
                    <Text style={[globalStyles.text2]}>Qty: {item?.qty}</Text>
                </View>
                 <View>
                 <Text style={[globalStyles.text2]}>₹{item?.unitPrice*item?.qty}</Text>
                <TouchableOpacity onPress={()=>delatecart(item?.productId)} style={{marginTop:"auto",marginLeft:"auto"}}>
                <RenderIcon iconColor={'red'} iconSize={20} iconName={'delete'} iconfrom={'MaterialCommunityIcons'}/>
                </TouchableOpacity>
                 </View>
            </View>
        )}/>
        <View style={[globalStyles.straightline,{paddingHorizontal:5}]}></View>
    { data?.length&&   <View style={[globalStyles.rowflex,{marginTop:10,paddingLeft:2}]}>
        <Text style={[globalStyles.text]}>₹{totalPrice}</Text>
        <CustomButton style={{height:40,width:130,borderRadius:5,backgroundColor:theme.colors.primary}} width={'50%'} onPressfuntion={()=>setAddresModal(true)} text={"Place Order"}/>
        </View>}
             <Modal transparent={true} visible={addressModal} onRequestClose={()=>setAddresModal(false)}>
                <TouchableWithoutFeedback>
                    <View style={{flex:.2,backgroundColor:"rgba(0,0,0,.1)"}}></View>
                </TouchableWithoutFeedback>
                <Address setModal={setAddresModal} placeOrder={placeOrder}/>

            </Modal>
    </View>
  )
}

export default Mycart