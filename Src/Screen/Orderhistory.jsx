import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native'
import React, { useEffect, useState } from 'react'
import { http } from '../utils/AxiosInstance';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { globalStyles } from '../utils/GlobalStyles';
import theme from '../utils/theme';
import { CustomButton } from '../components/CustomButton';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import moment from "moment"
import { navigate } from '../../App';
import { useNavigation } from '@react-navigation/native';

const Orderhistory = ({ route }) => {
    const type = route?.params?.type
    const [data, setdata] = useState([]);
    const [eDAta, seteData] = useState([]);
    const [shop, setShop] = useState(type === 'shop' ? true : false);
    const [expand, setExpand] = useState();
    // const [expand]
    const getdata = async () => {
        const userid = await AsyncStorage.getItem('UserID')
        try {
            const { data } = await http.get("/", {
                params: {
                    method: "pujaOrderList",
                    userId: userid
                }
            });
            const data2 = await http.get("/", {
                params: {
                    method: "myOrder",
                    userId: userid
                }
            });
            setdata(data?.myOrder)
            console.log(data, "pujax")
            seteData(data2?.data?.myOrder);
        } catch (error) {
            console.log(error);
        }
    }
    useEffect(() => {
        getdata()
    }, [])
    const navigation = useNavigation()
    return (
        <View style={[globalStyles.container3]}>
            <View style={[globalStyles.rowflex]}>
                <CustomButton onPressfuntion={() => setShop(false)} style={{ opacity: !shop ? 1 : .5 }} width={"48%"} text={'Puja'}></CustomButton>
                <CustomButton onPressfuntion={() => setShop(true)} style={{ opacity: shop ? 1 : .5 }} width={"48%"} textColor={'white'} text={'Shop'}></CustomButton>
            </View>
            {shop ? <FlatList contentContainerStyle={{ paddingBottom: 50 }}
                ListEmptyComponent={<Text style={[globalStyles.text, { marginTop: 20, marginLeft: '35%' }]}>No Orders Found</Text>} data={eDAta} renderItem={({ item, index }) => (
                    <View style={{ marginTop: 10 }}>
                        <TouchableOpacity onPress={() => { navigation.navigate('Order Detail', { data: item }) }} style={[globalStyles.box, { height: 70, borderLeftWidth: 4, borderLeftColor: theme.colors.primary, borderBottomColor: theme.colors.primary, borderBottomWidth: 1, paddingVertical: 0, paddingHorizontal: 0 }]}>
                            <View style={{ width: 40, backgroundColor: theme.colors.primary, height: '100%', borderTopLeftRadius: 4, borderBottomLeftRadius: 4, marginRight: 10, justifyContent: 'center', alignItems: 'center' }}>
                                <Text style={[globalStyles.text, { fontSize: 18 }]}>{moment(item?.order_date).format('DD')}</Text>
                                <Text style={[globalStyles.text]}>{moment(item?.order_date).format('MMM')}</Text>
                            </View>
                            <Image source={{ uri: item?.productList?.[0]?.img }} style={{ width: 60, height: 60, borderRadius: 10 }} />
                            <Text style={[globalStyles.text, { width: 150, marginLeft: 7 }]}>{item?.productList?.[0]?.product}</Text>
                            <View style={{ marginLeft: 'auto', marginRight: 10 }}>
                                <Text style={[globalStyles.text]}>{item?.orderStatus}</Text>
                                <Text style={[globalStyles.text]}>₹ {item?.amount}</Text>
                            </View>
                        </TouchableOpacity>

                    </View>
                )} /> : <FlatList
                ListEmptyComponent={<Text style={[globalStyles.text, { marginTop: 20, marginLeft: '35%' }]}>No Orders Found</Text>}
                contentContainerStyle={{ paddingBottom: 50 }} data={data} renderItem={({ item, index }) => (
                    <TouchableOpacity onPress={() => { navigation.navigate('Order Puja', { data: item }) }} style={[globalStyles.box, { borderLeftWidth: 4, height: 125, borderLeftColor: theme.colors.primary, borderBottomColor: theme.colors.primary, borderBottomWidth: 1 }]}>
                        <Image source={{ uri: item?.image }} style={{ width: 100, height: 100, borderRadius: 10 }} />
                        <View style={{ marginLeft: 10 }}>
                            <Text style={[globalStyles.text2,]}>{item?.pujaName}</Text>
                            <Text style={[globalStyles.text]}>₹ {item?.amount}</Text>
                            <Text style={[globalStyles.text2, { opacity: .5, fontSize: 14 }]}><MaterialCommunityIcons name="calendar" /> {item?.pujaDate}</Text>
                            <Text style={[globalStyles.text2, { opacity: .5, fontSize: 14 }]}><MaterialCommunityIcons name="clock-time-eight-outline" />
                                {item?.pujaTime}
                            </Text>
                            {/* {expand==index&&<View>
                    <Text style={[globalStyles.text]}></Text>
                    </View>} */}
                        </View>

                        {/* <View style={{marginLeft:'auto'}}>
               <Text style={[globalStyles.text2,{opacity:.5,fontSize:14}]}></Text>
               </View> */}
                    </TouchableOpacity>
                )} />}
        </View>
    )
}

export default Orderhistory