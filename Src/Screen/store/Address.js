import { View, Text, FlatList, TouchableOpacity, KeyboardAvoidingView, ScrollView } from 'react-native';
import React, { useEffect, useState } from 'react';
import { addAdress } from '../function';
import { http } from '../../utils/AxiosInstance';
import { CustomTextInput } from '../../components/CustomTextInput';
import { globalStyles } from '../../utils/GlobalStyles';
import { CustomButton } from '../../components/CustomButton';
import theme from '../../utils/theme';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { RenderIcon } from '../RenderIcon';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Address = ({ route, placeOrder, setModal, noheader, setId, onPress }) => {
  const item = route?.params?.data;
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [userId, setUserId] = useState('');
  const [houseNo, setHouseNo] = useState('');
  const [prev, setPrev] = useState();
  const [selectedAddRess, setSelectedadd] = useState();
  const [show, setShow] = useState(false);
  const user = useSelector((state) => state?.user?.data);

  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');

  useEffect(() => {
    fetchdata();
  }, []);
  // console.log('ser',user)

  const fetchdata = async () => {
    try {
      console.log('fet')
      const userid = await AsyncStorage.getItem('UserID');
      const { data } = await axios.get(`https://vaidikworldastrology.com/api/activity.php?method=viewAddress&userId=${userid}`);
      setPrev(data);
      // console.log(da)
      // setShow(false);
    } catch (error) {
      console.log(error);
    }
  };

  const add = async () => {
    try {
      const userId = await AsyncStorage.getItem('UserID');

      const data = await addAdress(city, pincode, streetAddress, houseNo, userId, name, mobile);
      if (data) {
        setCity('');
        setPincode('');
        setStreetAddress('');
        setHouseNo('');
        fetchdata();
      }
      fetchdata();
      setShow(false)
    } catch (error) {
      console.log(error);
    }
  };

  const placeorder = async () => {
    try {
      placeOrder(selectedAddRess);
    } catch (error) {
      console.log(error);
    }
  };

  const select = (item) => {
    setSelectedadd(item?.addressId);
    setId && setId(item?.addressId)
    setCity(item?.city);
    setHouseNo(item?.houseNo);
    setPincode(item?.pincode);
    setStreetAddress(item?.streetAddress);
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }}>
      <View
        style={{
          justifyContent: 'center',
          backgroundColor: 'white',
          padding: 10,
          flex: 1,
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
        }}
      >
        {!noheader && <View>
          <TouchableOpacity
            onPress={() => setModal(false)}
            style={{
              // height: 40,
              width: 40,
              borderRadius: 30,
              backgroundColor: 'white',
              justifyContent: 'center',
              alignItems: 'center',
              marginLeft: 'auto',
            }}
          >
            <RenderIcon iconName={'close'} iconfrom={'MaterialCommunityIcons'} iconColor={'black'} iconSize={20} />
          </TouchableOpacity>

          <Text style={[globalStyles.text]}>Address book</Text>
        </View>}

        {/* Add New Address Button */}
        {!show && <TouchableOpacity
          onPress={() => setShow(true)}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: theme.colors.primary,
            padding: 10,
            borderRadius: 10,
            marginVertical: 10,
          }}
        >
          <RenderIcon iconName={'plus'} iconfrom={'MaterialCommunityIcons'} iconColor={'white'} iconSize={20} />
          <Text style={[globalStyles.text, { marginLeft: 10, color: 'white' }]}>Add New Address</Text>
        </TouchableOpacity>}

        {/* Instructions if there are no addresses */}
        {!prev?.addressBook && <Text style={[globalStyles.text2]}>For adding a new address, click on the plus button</Text>}

        {/* Show Add Address Form */}
        {show ? (
          <View style={{ borderRadius: 10, justifyContent: 'space-between', }}>
            <ScrollView>

              <CustomTextInput marginTop={10} noicon={true} value={name} placeholder={'Enter Name'} setValue={setName} />
              <CustomTextInput
                numeric={'numeric'}
                marginTop={10}
                noicon={true}
                value={mobile}
                placeholder={'Enter Mobile Number'}
                setValue={setMobile}
              />
              <View style={[globalStyles.rowflex]}>
                <CustomTextInput width={'50%'} marginTop={10} noicon={true} value={city} placeholder={'Enter City'} setValue={setCity} />
                <CustomTextInput
                  numeric={'numeric'}
                  width={'48%'}
                  marginTop={10}
                  noicon={true}
                  value={pincode}
                  placeholder={'Enter Pincode'}
                  setValue={setPincode}
                />
              </View>
              <CustomTextInput numeric={"numeric"} marginTop={10} noicon={true} value={houseNo} placeholder={'Enter House Number'} setValue={setHouseNo} />
              <CustomTextInput marginTop={10} noicon={true} value={streetAddress} placeholder={'Enter Street Address'} setValue={setStreetAddress} />

              <View style={[globalStyles.rowflex, { marginTop: 10 }]}>
                <CustomButton width={'45%'} onPressfuntion={() => add()} bg={theme.colors.primary} text={'Add Address'} />
                <CustomButton width={'45%'} onPressfuntion={() => setShow(false)} text={'Cancel'} />

              </View>
            </ScrollView>

          </View>
        ) : (
          <View style={{ flex: 1 }}>
            <FlatList
              data={prev?.addressBook}
              contentContainerStyle={{ paddingBottom: 100, marginBottom: 120 }}
              renderItem={({ item, index }) => (
                <TouchableOpacity
                  onPress={() => select(item)}
                  style={{ marginVertical: 5 }}
                >
                  <View
                    style={[
                      globalStyles.box,
                      {
                        borderWidth: 1.5,
                        borderColor: selectedAddRess == item?.addressId ? 'rgba(0,0,0,.1)' : 'white',
                        margin: 2,
                        // height: 80,
                        flexDirection: 'row',
                        alignItems: 'center',
                      },
                    ]}
                  >
                    {/* Radio button on the left */}
                    <View style={{ marginRight: 10 }}>
                      <RenderIcon
                        iconName={selectedAddRess === item?.addressId ? 'radiobox-marked' : 'radiobox-blank'}
                        iconfrom={'MaterialCommunityIcons'}
                        iconColor={theme.colors.primary}
                        iconSize={20}
                      />
                    </View>

                    {/* Address details */}
                    <View>
                      <Text style={[globalStyles.text, { opacity: 0.6, fontWeight: 'normal' }]}>{item?.name}</Text>
                      <Text style={[globalStyles.text, { opacity: 0.6, fontWeight: 'normal' }]}>{item?.phone}</Text>

                      <Text style={[globalStyles.text, { fontWeight: 'normal' }]}>
                        {item?.houseNo}, {item?.streetAddress}, {item?.city} - {item?.pincode}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              )}
            />
          </View>
        )}
        {selectedAddRess && !show && (
          <CustomButton
            marginTop={30}
            style={{ position: 'absolute', bottom: 50, left: 10, right: 20, zIndex: 1, }}
            bg={theme.colors.primary}
            textColor={'white'}
            onPressfuntion={() => onPress ? onPress() : placeorder()}
            text={'Deliver Here'}
          />
        )}
      </View>
    </KeyboardAvoidingView >

  );
};

export default Address;
