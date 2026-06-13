import { View, Text, ScrollView } from 'react-native';
import React from 'react';
import { globalStyles } from '../utils/GlobalStyles';
import { CustomButton } from '../components/CustomButton';

const OrderhistoryDetailPuja = ({ route, navigation }) => {
  const data = route?.params?.data;

  // Array of alternating colors for rows: yellow, orange, light orange
  const rowColors = ['#FFF176', '#FFB74D', '#FFE0B2']; // Yellow, Orange, Light Orange

  return (
    <View style={[globalStyles.container3, { backgroundColor: '#FAF3E0' }]}>
      <ScrollView contentContainerStyle={{ paddingBottom: 100, paddingHorizontal: 20 }}>
        <CustomButton text="View Invoice" textColor={'white'} onPressfuntion={() => navigation.navigate('Browser', { url: `https://vaidikworldastrology.com/puja_invoice.php?booking_id=${data?.bookingId}` })} />
        {/* Section: Basic Info */}
        <View style={[globalStyles.card, { padding: 20, backgroundColor: '#fff', borderRadius: 10, marginBottom: 20, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 8, elevation: 3, marginTop: 5 }]}>
          <Text style={[globalStyles.text, { fontSize: 18, fontWeight: 'bold', color: '#4A4A4A' }]}>Name: <Text style={{ fontWeight: 'normal', color: '#7D7D7D' }}>{data.name}</Text></Text>
          <Text style={[globalStyles.text, { marginTop: 10, fontSize: 16, color: '#4A4A4A' }]}>Puja Date: <Text style={{ fontWeight: 'normal', color: '#7D7D7D' }}>{data.pujaDate}</Text></Text>
          <Text style={[globalStyles.text, { marginTop: 10, fontSize: 16, color: '#4A4A4A' }]}>Puja Time: <Text style={{ fontWeight: 'normal', color: '#7D7D7D' }}>{data.pujaTime}</Text></Text>
          <Text style={[globalStyles.text, { marginTop: 10, fontSize: 16, color: '#4A4A4A' }]}>Amount: <Text style={{ fontWeight: 'normal', color: '#7D7D7D' }}>{data.amount}</Text></Text>
          <Text style={[globalStyles.text, { marginTop: 10, fontSize: 16, color: '#4A4A4A' }]}>Address: <Text style={{ fontWeight: 'normal', color: '#7D7D7D' }}>{data.address}</Text></Text>
        </View>

        {/* Section: General Arrange Samagri */}
        {/* <View style={{ marginBottom: 20 }}>
         {data?.generalArrange&& <View style={[globalStyles.rowflex, { marginTop: 15 }]}>
            <Text style={[globalStyles.text, { fontSize: 18, fontWeight: 'bold', color: '#D97B23' }]}>Samagri (General Arrange)</Text>
            <Text style={[globalStyles.text, { fontSize: 18, fontWeight: 'bold', color: '#D97B23' }]}>Quantity</Text>
          </View>}
          {data?.generalArrange?.split(',')?.map((item, index) => {
            const ite = item?.split(":");
            const rowColor = rowColors[index % 3]; // Alternate between yellow, orange, light orange

            return (
              <View
                key={index}
                style={[
                  globalStyles.rowflex,
                  {
                    backgroundColor: rowColor,
                    padding: 15,
                    marginVertical: 5,
                    borderRadius: 8,
                    shadowColor: '#000',
                    shadowOpacity: 0.05,
                    shadowRadius: 3,
                    elevation: 2,
                  },
                ]}
              >
                <Text
                  style={[
                    globalStyles.text2,
                    { fontSize: 16, width: "50%", color: "#4A4A4A" },
                  ]}
                >
                  {ite?.[0]}
                </Text>
                <Text
                  style={[
                    globalStyles.text2,
                    { fontSize: 16, width: "50%", textAlign: "right", color: "#4A4A4A" },
                  ]}
                >
                  {ite?.[1]}
                </Text>
              </View>
            );
          })}
        </View> */}

        {/* Section: Customer Arrange Samagri */}
        {/* <View>
       {data?.customerArrange&&   <View style={[globalStyles.rowflex, { marginTop: 15 }]}>
            <Text style={[globalStyles.text, { fontSize: 18, fontWeight: 'bold', color: '#D97B23' }]}>Samagri (Customer Arrange)</Text>
            <Text style={[globalStyles.text, { fontSize: 18, fontWeight: 'bold', color: '#D97B23' }]}>Quantity</Text>
          </View>}
          {data?.customerArrange?.split(',')?.map((item, index) => {
            const ite = item?.split(":");
            const rowColor = rowColors[index % 3]; // Alternate between yellow, orange, light orange

            return (
              <View
                key={index}
                style={[
                  globalStyles.rowflex,
                  {
                    backgroundColor: rowColor,
                    padding: 15,
                    marginVertical: 5,
                    borderRadius: 8,
                    shadowColor: '#000',
                    shadowOpacity: 0.05,
                    shadowRadius: 3,
                    elevation: 2,
                  },
                ]}
              >
                <Text
                  style={[
                    globalStyles.text2,
                    { fontSize: 16, width: "50%", color: "#4A4A4A" },
                  ]}
                >
                  {ite?.[0]}
                </Text>
                <Text
                  style={[
                    globalStyles.text2,
                    { fontSize: 16, width: "50%", textAlign: "right", color: "#4A4A4A" },
                  ]}
                >
                  {ite?.[1]}
                </Text>
              </View>
            );
          })}
        </View> */}

      </ScrollView>
    </View>
  );
};

export default OrderhistoryDetailPuja;
