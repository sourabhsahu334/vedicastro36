import {
    View,
    Text,
    Image,
    ScrollView,
    Switch,
    Modal,
    TouchableOpacity,
    TouchableWithoutFeedback,
    TextInput,
    ToastAndroid,
    Keyboard,
    SafeAreaView,
    Alert,
    BackHandler,
    KeyboardAvoidingView,
    ActivityIndicator
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { globalStyles } from '../utils/GlobalStyles';
import { CustomButton } from '../components/CustomButton';
import { http } from '../utils/AxiosInstance';
import theme from '../utils/theme';
import DateTimePicker from '@react-native-community/datetimepicker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/MaterialIcons'; // Import vector icons
import Header from '../Assets/Header';
import { RenderIcon } from './RenderIcon';
import BorderShine from './Borderview';
import Global from '../Utilities/Global';
import StepBar from './Stesps';
import Address from './store/Address';
import { startpay } from './Phonepe';
import { navigate } from '../../App';
import axios from 'axios';
import moment from 'moment';

const sanitizeJSONString = (str) => {
    return str.replace(/[\u0000-\u001F\u007F-\u009F]/g, '');
};

const PujalistDetail = ({ route }) => {
    const data = route?.params?.data;
    console.log(data, "pujnnna");
    const [includeSamagri, setIncludeSamagri] = useState(true); // state to toggle fee
    const [modalVisible, setModalVisible] = useState(false); // state to handle modal visibility
    const [date, setDate] = useState(new Date()); // state to handle date picker
    const [mode, setMode] = useState('date'); // state to handle mode for DateTimePicker
    const [showPicker, setShowPicker] = useState(false); // state to show/hide DateTimePicker
    const [showDatePicker, setShowDatePicker] = useState(false); // DatePicker toggle
    const [showTimePicker, setShowTimePicker] = useState(false); // TimePicker toggle
    const [addressId, setAddressId] = useState()
    const [loading, setLoading] = useState(false)
    const [name, setName] = useState(''); // For user's name
    const [phoneNumber, setPhoneNumber] = useState(''); // For user's phone number
    const [address, setAddress] = useState(''); // For user's address
    const amount = includeSamagri ? data?.feesSamagri : data?.feesWithout // dynamic price based on toggle
    const [currentStep, setCurrentStep] = useState(1);

    const nextStep = () => {
        if (currentStep < 3) setCurrentStep(currentStep + 1);
    };

    const previousStep = () => {
        if (currentStep > 1) setCurrentStep(currentStep - 1);
    };


    // useEffect(() => {
    //     const backAction = () => {
    //         console.log('backsdf')
    //      if(currentStep==2){
    //         setCurrentStep(1)
    //      }
    //       return true;
    //     };

    //     const backHandler = BackHandler.addEventListener(
    //       'hardwareBackPress',
    //       backAction,
    //     );

    //     return () => backHandler.remove();
    //   }, []);


    const price = data?.currencySamagri ? (includeSamagri ? data?.currencySamagri?.split(" ")?.[1] : data?.currencyWithout?.split(" ")?.[1]) : (includeSamagri ? data?.feesSamagri : data?.feesWithout); // dynamic price based on toggle

    const [Data, setData] = useState();


    const getData = async value => {
        let result = await fetch(Global.BASE_URL + 'myProfile&userId=' + value);
        result = await result.json();
        setData(result.response);
        console.log(result);
    };

    useEffect(() => {
        AsyncStorage.getItem('UserID').then(value => {
            console.log(value);
            getData(value);
        });
    }, []);

    useEffect(() => {
        setName(Data?.name);
        setPhoneNumber(Data?.mobile)
    }, [Data])


    const bookPuja = async () => {
        try {
            setLoading(true)
            const id = 'txn' + Math.floor(Math.random() * 100000000);

            // return navigate
            const payment = await startpay(parseInt(includeSamagri ? data?.feesSamagri : data?.feesWithout));
            if (!payment.status) {
                setLoading(false)
                return Alert.alert('Payment is not completed')
            }
            const user = await AsyncStorage.getItem("UserID");
            const res = await axios.get("https://vaidikworldastrology.com/api/activity.php", {
                params: {
                    method: "pujaBooking",
                    txnId: payment?.paymentResult?.transactionId,
                    amount: includeSamagri ? data?.feesSamagri : data?.feesWithout,
                    userId: user,
                    cityId: data?.cityId,
                    pujaTime: moment(date).format('HH:mm'),
                    pujaDate: moment(date).format('YYYY-MM-DD'),
                    pujaId: data?.pujaId,
                    name,
                    phoneNumber,
                    address: addressId
                }
            });
            if (res?.data?.response?.status == 1) {
                setLoading(false)
                ToastAndroid.show("Successfully Booked", ToastAndroid.SHORT);
                setModalVisible(false); // Close the modal after booking
                navigate('Order History')
            } else {
                setLoading(false)
                setModalVisible(false); // Close the modal after booking
                Alert.alert(res?.data?.response?.message)
            }
        } catch (error) {
            console.log(error);
            setLoading(false)
            ToastAndroid.show("Successfully Booked", ToastAndroid.SHORT);
            setModalVisible(false); // Close the modal after booking
            navigate('Order History')
        }
    };


    const procedureInvolved = [
        "Guruji Dakshina",
        "All Pooja Samagri",
        "Fruit and Flowers",
        "Travelling Charges"
    ]
    const inclusions = [
        "Guruji Dakshina",
        //   "All Pooja Samagri",
        //   "Fruit and Flowers",
        "Travelling Charges"
    ]
    //   };

    //   console.log(pujaDetails);


    const onChange = (event, selectedDate) => {
        const currentDate = selectedDate || date;
        setShowPicker(false);
        setDate(currentDate);
        setShowDatePicker(false);
        setShowTimePicker(false);
    };

    const showMode = (currentMode) => {
        setShowPicker(true);
        setMode(currentMode);
    };

    // Sanitize and parse the JSON strings
    const descriptionData = []
    const customerArrangeData = []

    return (
        loading ?
            <ActivityIndicator size="large" color={theme.colors.primary} />
            :
            <KeyboardAvoidingView style={{ flex: 1 }}>

                <View style={{ flex: 1 }}>
                    <Header name={'Puja Detail'} />

                    <View style={[globalStyles.container3, { paddingHorizontal: 0, paddingVertical: 5 }]}>
                        <Image
                            //  resizeMode='contain'
                            style={{ height: 150, width: "100%", borderRadius: 5, overflow: "hidden", borderWidth: 1.5, borderColor: "white" }}
                            source={{ uri: data?.icon }}
                        />
                        <ScrollView contentContainerStyle={{ paddingBottom: 120, padding: 20 }} >


                            <Text style={[globalStyles.text, { color: theme.colors.primary, fontSize: 18 }]}>{data?.name}</Text>
                            <View style={[{ flexDirection: 'row', alignItems: 'baseline', height: 100 }]}>
                                <View>
                                    <TouchableOpacity onPress={() => setIncludeSamagri(true)} style={[globalStyles.rowflex, { width: "65%", marginTop: 10 }]}>
                                        <Text style={[globalStyles.text, { fontSize: 15 }]}>With Samagri</Text>
                                        <RenderIcon iconColor={theme.colors.primary} iconSize={20} iconName={includeSamagri ? "circle" : 'circle-outline'} iconfrom={'MaterialCommunityIcons'} />
                                    </TouchableOpacity>
                                    <TouchableOpacity onPress={() => setIncludeSamagri(false)} style={[globalStyles.rowflex, { width: "65%", marginVertical: 10 }]}>
                                        <Text style={[globalStyles.text, { fontSize: 15 }]}>Without Samagri</Text>
                                        <RenderIcon iconColor={theme.colors.primary} iconSize={20} iconName={!includeSamagri ? "circle" : 'circle-outline'} iconfrom={'MaterialCommunityIcons'} />
                                    </TouchableOpacity>
                                </View>
                                <BorderShine height={36} width={100} price={price} unit={data?.currencySamagri ? "AED" : "RS"} />
                            </View>
                            <Text style={[globalStyles.text, { opacity: .7, textDecorationLine: 'underline', marginBottom: 10 }]}>Included</Text>
                            {includeSamagri
                                ? procedureInvolved?.map((item, index) => (
                                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                        <RenderIcon iconfrom={'Entypo'} iconColor={'rgba(0,0,0,.7)'} iconSize={18} iconName={'dot-single'} />
                                        <Text
                                            key={`inclusion-${index}`}
                                            style={[globalStyles.text2, { opacity: 0.7 }]}
                                        >
                                            {item}
                                        </Text>
                                    </View>
                                ))
                                : inclusions?.map((item, index) => (
                                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                        <RenderIcon iconfrom={'Entypo'} iconColor={'rgba(0,0,0,.7)'} iconSize={18} iconName={'dot-single'} />
                                        <Text
                                            key={`inclusion-${index}`}
                                            style={[globalStyles.text2, { opacity: 0.7 }]}
                                        >
                                            {item}
                                        </Text>
                                    </View>
                                ))
                            }
                            <Text style={[globalStyles.text, { opacity: .7, textDecorationLine: 'underline', marginTop: 20, marginBottom: 5 }]}>Puja Detail</Text>

                            <Text style={[globalStyles.text2, { margin: 5, opacity: .6 }]}>{data?.description}</Text>
                        </ScrollView>
                        <CustomButton style={{ marginBottom: 70, width: '90%', marginLeft: "auto", marginRight: "auto" }} text={"Buy Now"} bg={theme.colors.primary} onPressfuntion={() => setModalVisible(true)} />

                        <Modal
                            animationType="slide"
                            transparent={true}
                            visible={modalVisible}
                            onRequestClose={() => { if (currentStep == 1) { setModalVisible(false); } if (currentStep == 2) { setCurrentStep(1) } if (currentStep == 3) { setCurrentStep(2) } }}
                        >
                            <TouchableWithoutFeedback onPress={() => {
                                setModalVisible(false);
                                Keyboard.dismiss(); // Hide keyboard when modal is clicked outside
                            }}>
                                <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,.2)" }}></View>
                            </TouchableWithoutFeedback>
                            <View style={{ height: "78%", marginTop: "auto", backgroundColor: "white", padding: 20 }}>
                                <StepBar currentStep={currentStep} />
                                {currentStep == 1 && <View style={globalStyles.modalContainer}>
                                    {/* <Text style={[globalStyles.text, { marginTop: 10 }]}>Fill in the details</Text> */}
                                    <View style={{ marginVertical: 20 }}>
                                        {/* Name Input */}
                                        <View style={{ flexDirection: 'row', alignItems: 'center', }}>
                                            <Icon name="person" size={24} color={theme.colors.primary} />
                                            <TextInput
                                                placeholderTextColor={'rgba(0,0,0,.5)'}

                                                style={globalStyles.textInput}
                                                placeholder="Your Name"
                                                // placeholderTextColor={'rgba()'}
                                                value={name}
                                                onChangeText={setName}
                                            />
                                        </View>

                                        {/* Phone Number Input */}
                                        <View style={{ flexDirection: 'row', alignItems: 'center', }}>
                                            <Icon name="phone" size={24} color={theme.colors.primary} />
                                            <TextInput
                                                placeholderTextColor={'rgba(0,0,0,.5)'}

                                                style={globalStyles.textInput}
                                                placeholder="Phone Number"
                                                keyboardType="phone-pad"
                                                value={phoneNumber}
                                                onChangeText={setPhoneNumber}
                                            />
                                        </View>

                                        {/* Address Input */}
                                        {/* <View style={{ flexDirection: 'row', alignItems: 'center',  }}>
                                <Icon name="location-on" size={24} color={theme.colors.primary} />
                                <TextInput
                                   placeholderTextColor={'black'}
                                   style={globalStyles.textInput}
                                   placeholder="Your Address"
                                   value={address}
                                   onChangeText={setAddress}
                                   />
                            </View> */}

                                        {/* Puja Date Input */}
                                        <View style={{ flexDirection: 'row', alignItems: 'center', }}>
                                            <Icon name="event" size={24} color={theme.colors.primary} />
                                            <TextInput
                                                placeholderTextColor={'rgba(0,0,0,.5)'}
                                                style={globalStyles.textInput}
                                                placeholder="Puja Date"
                                                value={
                                                    date
                                                        ? `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')
                                                        }/${date.getFullYear()}`
                                                        : ''
                                                }
                                                onFocus={() => {
                                                    Keyboard.dismiss(); // Dismiss keyboard when focusing
                                                    setShowDatePicker(true);
                                                }}
                                            />
                                        </View>

                                        {/* Puja Time Input */}
                                        <View style={{ flexDirection: 'row', alignItems: 'center', }}>
                                            <Icon name="schedule" size={24} color={theme.colors.primary} />
                                            <TextInput
                                                placeholderTextColor={'rgba(0,0,0,.5)'}

                                                style={globalStyles.textInput}
                                                placeholder="Puja Time"
                                                value={date?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                onFocus={() => {
                                                    Keyboard.dismiss(); // Dismiss keyboard when focusing
                                                    setShowTimePicker(true);
                                                }}
                                            />
                                        </View>
                                    </View>

                                    {showDatePicker && (
                                        <DateTimePicker
                                            value={date}
                                            mode="date"
                                            display="default"
                                            onChange={onChange}
                                            minimumDate={new Date()}
                                        />
                                    )}

                                    {showTimePicker && (
                                        <DateTimePicker
                                            value={date}
                                            mode="time"
                                            is24Hour={true}
                                            display="default"
                                            onChange={onChange}

                                        />
                                    )}

                                    {/* <Text style={[globalStyles.text, { opacity: 0.5 }]}>Advanced booking price RS {Number(amount)}</Text> */}
                                    <Text style={[globalStyles.text, { opacity: 0.5 }]}>Booking Price : RS {amount}</Text>
                                    {/* <View style={{backgroundColor:'black',height:'100%',width:'100%',}}></View> */}
                                    <CustomButton style={{ marginTop: 15 }} width={"100%"} text={"Next"} bg={theme.colors.primary} onPressfuntion={() => {
                                        if (name && phoneNumber && date) { setCurrentStep(2) }
                                        else {
                                            Alert.alert('Alert', 'Please fill all the fields');
                                        }

                                    }} />
                                </View>}
                                {currentStep == 2 && <Address setId={setAddressId} onPress={() => bookPuja()} noheader={true} />}
                            </View>
                        </Modal>
                    </View>
                </View>
            </KeyboardAvoidingView>


    );
};

export default PujalistDetail;
