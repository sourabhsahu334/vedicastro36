import { View, Text, Image, ScrollView } from 'react-native';
import React from 'react';
import { globalStyles } from '../utils/GlobalStyles';
import { RenderIcon } from './RenderIcon';
import { CustomButton } from '../components/CustomButton';

const OrderhistoryDetail = ({ route, navigation }) => {
  console.log(route?.params?.data, "xx");
  const data = route?.params?.data
  return (
    <View style={[globalStyles.container3]}>
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={[globalStyles.rowflex, { marginTop: 10 }]}>
          <Text style={[globalStyles.text]}>Order status</Text>
          {/* <Text style={[globalStyles.text,{opacity:.5,width:'50%',marginLeft:10}]}>----------------------></Text> */}
          <Text style={[globalStyles.text, { marginLeft: 'auto', marginRight: 5 }]}>{data?.orderStatus}</Text>
          <RenderIcon iconName={'check-circle'} iconColor={'green'} iconSize={25} iconfrom={'MaterialCommunityIcons'} />
        </View>
        {route?.params?.data?.productList?.map((ite, index) => (
          <View style={{ backgroundColor: 'rgba(0,0,0,.1)', padding: 10, marginTop: 10, borderRadius: 10 }}>
            <Image style={{ height: 250, width: '100%' }} source={{ uri: ite?.img }} />
            <View style={[globalStyles.rowflex, { marginTop: 10 }]}>
              <Text style={[globalStyles.text, { opacity: 0.5 }]}>
                {index + 1}) {ite.product}
              </Text>
              <Text style={[globalStyles.text, { opacity: .5, marginLeft: 'auto', marginRight: 10 }]}>
                ₹{ite?.price}
              </Text>
              {/* <Text style={[globalStyles.text2, {opacity: 0.5}]}>
          Qty:-{ite.qty} 
          </Text> */}
            </View>
          </View>
        ))}
        <CustomButton text="View Invoice" textColor={'white'} onPressfuntion={() => navigation.navigate('Browser', { url: `https://vaidikworldastrology.com/shop_invoice.php?order_id=${data?.orderId}` })} />
        <Text style={[globalStyles.text2, { marginTop: 10 }]}>Delivery address - {data?.address}</Text>
        <View style={[globalStyles.rowflex, { marginTop: 10 }]}>
          <Text style={[globalStyles.text]}>Number of products</Text>
          <Text style={[globalStyles.text]}>{data?.productList?.length}</Text>

        </View>
        <View style={[{ height: 2, width: "100%", backgroundColor: 'black', opacity: .1, marginTop: 15 }]}></View>
        <View style={[globalStyles.rowflex, { marginTop: 10 }]}>
          <Text style={[globalStyles.text]}>Total amount</Text>
          <Text style={[globalStyles.text]}>₹{data?.amount}</Text>

        </View>
      </ScrollView>
    </View>
  );
};

export default OrderhistoryDetail;
