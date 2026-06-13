import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  FlatList,
  Modal,
  ToastAndroid,
  BackHandler,
  Alert,
} from 'react-native';
import Colours from '../Assets/Colours';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DatePicker from 'react-native-date-picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import Family from '../Utilities/Family';
import theme from '../utils/theme';
import { RenderIcon } from './RenderIcon';
import moment from 'moment';
import { globalStyles } from '../utils/GlobalStyles';
import { setDoc } from '@react-native-firebase/firestore';

const GLOBAL = require('../Utilities/Global');

const CreateProfile = ({ navigation }) => {
  const [name, setName] = useState('');
  const [gender, setGender] = useState('');
  const [Address, handleAddressChange] = useState('');
  const [TOB, setTOB] = useState(null);
  const [DOB, setDOB] = useState(null);
  const [date, setData] = useState(new Date(1995, 0, 1, 9, 0))
  const [open, setOpen] = useState(false);
  const [opens, setOpens] = useState(false);
  const [openPOBModal, setopenPOBModal] = useState(false);
  const [City, setCity] = useState('');
  const [places, setPlaces] = useState([]);
  const [longitude, setLongitude] = useState(null);
  const [latitude, setLatitude] = useState(null);
  const [UserID, setUserID] = useState();
  const [isLoading, SetLoading] = useState(true);
  const [POB, setPOB] = useState('');
  const [lastName, setLastName] = useState();



  useEffect(() => {
    SetLoading(true);
    AsyncStorage.getItem('UserID').then(value => {
      setUserID(value);
      // console.log(value,'s')
      getProfileData(value);
    });

  }, []);

  const getProfileData = async value => {
    // console.log(value,'s')
    return fetch(GLOBAL.BASE_URL + `myProfile&userId=${encodeURIComponent(value)}`)
      .then(response => response.json())
      .then(responseJson => {
        handleNameChange(responseJson.response.name);
        handleGenderChange(responseJson.response.gender);
        handlePOBChange(responseJson.response.placeOfBirth);
        handleAddressChange(responseJson.response.address);
        setCity(responseJson.response.city);
        SetLoading(false);
        if (responseJson?.response?.dob) {
          setDOB(moment(responseJson?.response?.dob, 'DD/MM/YYYY')?.toDate(), "date");

        }
        if (responseJson?.response?.tob) {
          setTOB(moment(responseJson?.response?.tob, 'hh:mm')?.toDate(), "date")
          console.log(responseJson?.response?.tob)
        }
        // setDOB();
      });
  };

  useEffect(() => {
    const backAction = () => {
      if (name) {
        navigation.navigate('Home');
      } else {
        BackHandler.exitApp();
      }
      return true;
    };

    const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);

    // Cleanup the event listener on unmount or dependency change
    return () => backHandler.remove();
  }, [name]); // <-- Add 'name' to the dependency array



  const CheckValidation = () => {
    if (name?.length == 0) {
      alert('Enter Your Name');
    } else if (gender?.length == 0) {
      alert('Select Your Gender');
    } else {
      console.log(DOB);
      // return
      handleCreateProfile();
    }
  };

  const handleCreateProfile = async () => {
    if (!DOB || !name || !gender || !TOB || !POB) {
      return Alert.alert('Fill all details')
    }
    const dob = DOB?.getDate() + '/' + (DOB?.getMonth() + 1) + '/' + DOB?.getFullYear();
    const tob = TOB.getHours() + ':' + TOB.getMinutes();
    return fetch(
      GLOBAL.BASE_URL +
      `updateProfile&name=${encodeURIComponent(name)}&dob=${encodeURIComponent(dob)}&gender=${encodeURIComponent(gender)}&tob=${encodeURIComponent(tob)}&pob=${encodeURIComponent(POB)}&address=${encodeURIComponent(Address)}&city=${encodeURIComponent(City)}&userId=${encodeURIComponent(UserID)}&lat=${encodeURIComponent(latitude)}&lon=${encodeURIComponent(longitude)}`
    )
      .then(response => response.json())
      .then(responseJson => {
        setTOB(null)
        setDOB(null)
        ToastAndroid.show('Profile created Successfully', ToastAndroid.SHORT);
        navigation.navigate('Home');
      });
  };

  const handleCityChange = text => {
    setPOB(text);
    if (text.length > 4) {
      fetch(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${text}}.json?access_token=pk.eyJ1IjoiYXN0cm93aXNkb20iLCJhIjoiY2xoYmhheHdoMHJuZDNkbnM2ZGo1a3N1aSJ9.fRwqQFdkcdTxkBXXayi-BQ`,
      )
        .then(response => response.json())
        .then(data => {
          setPlaces(data.features);
          console.log(data)
        });
    } else {
      setPlaces([]);
    }
  };

  const handlePlaceSelect = place => {
    setLongitude(place.center[0]);
    setLatitude(place.center[1]);
    setPOB(place.place_name);
    setPlaces([]);
  };
  useEffect(() => {
    console.log(places, "pl")
  }, [places])

  const handleNameChange = text => setName(text);
  const handleTOBChange = value => setTOB(value);
  const handleGenderChange = value => setGender(value);
  const handlePOBChange = value => setPOB(value);
  const handleUserID = value => setUserID(value);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Complete Profile</Text>
        <Text style={styles.headerSubtitle}>
          To get the best prediction in every call with your favourite astrologer, every time
        </Text>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>

        <View style={[styles.inputBox, { marginTop: 20 }]}>
          <Text style={styles.inputTitle}>Name*</Text>
          <View style={styles.nameInput}>

            {/* <RenderIcon iconName={'user'} iconfrom={"Feather"} iconSize={22} iconColor={"black"}/> */}

            <TextInput
              style={{ width: "100%" }}
              onChangeText={handleNameChange}
              value={name}
              color="black"
              placeholder="First Name"
              placeholderTextColor={'gray'}
            />
          </View>
        </View>

        <View style={styles.genderSelection}>
          <Text style={styles.inputTitle}>Select Gender</Text>
          <View style={styles.genderOptionsContainer}>
            <TouchableOpacity
              onPress={() => handleGenderChange('male')}
              style={[styles.genderOption, gender === 'male' && styles.genderOptionSelected]}>
            </TouchableOpacity>
            <Text style={[styles.genderOptionText, {}]}>
              Male
            </Text>
            <TouchableOpacity
              onPress={() => handleGenderChange('female')}
              style={[styles.genderOption, gender === 'female' && styles.genderOptionSelected, { marginLeft: 20 }]}>
            </TouchableOpacity>
            <Text style={[styles.genderOptionText,]}>
              Female
            </Text>
          </View>
        </View>
        <View style={styles.inputBox}>
          <Text style={styles.inputTitle}>Date Of Birth*</Text>
          <TouchableOpacity onPress={() => setOpen(true)} style={styles.datePicker}>
            {/* <RenderIcon iconName={'date-range'} iconSize={23} iconfrom={"MaterialIcons"} iconColor={"black"}/> */}

            {DOB ? <Text style={styles.dateText}>
              {DOB?.getDate()}/{DOB?.getMonth() + 1}/{DOB?.getFullYear()}
            </Text> : <Text style={[globalStyles.text2, { opacity: .5 }]}>Select Date</Text>}
            {<DatePicker
              modal
              open={open}
              date={DOB ? DOB : new Date(1995, 0, 1)}
              mode="date"
              onConfirm={date => {
                setOpen(false);
                setDOB(date);
                console.log(date)
              }}
              onCancel={() => { setOpen(false); ToastAndroid.show('Date did not change', ToastAndroid.SHORT) }}
            />}
          </TouchableOpacity>
        </View>
        <View style={styles.inputBox}>
          <Text style={styles.inputTitle}>Time of Birth*</Text>
          <TouchableOpacity onPress={() => setOpens(true)} style={styles.datePicker}>
            {/* <RenderIcon iconName={'time'} iconSize={22} iconfrom={"Ionicons"} iconColor={"black"}/> */}

            {TOB ? <Text style={styles.dateText}>
              {TOB?.getHours()}:{TOB?.getMinutes()}
            </Text> : <Text style={[globalStyles.text2, { opacity: .5 }]}>
              Select Time
            </Text>}
            <DatePicker
              modal
              open={opens}
              date={new Date(1995, 0, 1, 9, 0)}
              mode="time"
              onConfirm={TOB => {
                setOpens(false);
                setTOB(TOB);
              }}
              onCancel={() => setOpens(false)}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.inputBox}>
          <Text style={styles.inputTitle}>Place of Birth*</Text>
          <View style={styles.nameInput}>

            {/* <RenderIcon iconName={'place'} iconSize={23} iconfrom={"MaterialIcons"} iconColor={"black"}/> */}

            <TextInput
              value={POB}
              style={{ width: "100%" }}
              color="black"
              placeholder="Place of birth"
              onPressIn={() => setopenPOBModal(true)}
              onChangeText={handleCityChange}
              placeholderTextColor={'gray'}
            />
          </View>
          <FlatList
            data={places}
            renderItem={({ item }) => (
              <TouchableOpacity onPress={() => handlePlaceSelect(item)}>
                <Text style={styles.place}>{item?.place_name}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
        {/* <View style={styles.inputBox}>
          <Text style={styles.inputTitle}>Current Address*</Text>
          <TextInput
            style={styles.nameInput}
            onChangeText={handleAddressChange}
            value={Address}
            placeholder="Enter Flat, House No, Building, Apartment"
            placeholderTextColor={'gray'}
          />
        </View>
        <View style={styles.inputBox}>
          <Text style={styles.inputTitle}>City</Text>
          <TextInput
            style={styles.nameInput}
            onChangeText={setCity}
            value={City}
            placeholder="City"
            placeholderTextColor={'gray'}
          />
        </View> */}
        <TouchableOpacity onPress={CheckValidation} style={styles.createProfileButton}>
          <Text style={styles.createProfileButtonText}>Create Profile</Text>
        </TouchableOpacity>
      </ScrollView>
      <Modal visible={openPOBModal}>
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Enter Place of Birth</Text>
            <TouchableOpacity style={styles.modalCloseButton} onPress={() => setopenPOBModal(false)}>
              <Text style={styles.modalCloseButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
          <TextInput
            style={styles.modalInput}
            value={POB}
            placeholder="Enter Place of birth"
            placeholderTextColor={Colours.TextGrayColour}
            onChangeText={handleCityChange}
          />
          <FlatList
            data={places}
            renderItem={({ item }) => (
              <TouchableOpacity onPress={() => {
                setopenPOBModal(false);
                handlePlaceSelect(item);
              }}>
                <Text style={styles.modalPlaceText}>{item?.place_name}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: 'white',
  },
  header: {
    backgroundColor: theme.colors.buttonBG,
    padding: 10,
    borderRadius: 10,
    marginVertical: 10,
  },
  headerTitle: {
    fontSize: 18,
    color: 'white',
    fontFamily: Family.Medium,
    textAlign: 'center',
  },
  headerSubtitle: {
    color: 'white',
    opacity: 0.7,
    fontFamily: Family.Regular,
    textAlign: 'center',
    marginBottom: 10,
  },
  inputBox: {
    marginBottom: 20,
  },
  inputTitle: {
    color: Colours.TextGrayColour,
    fontFamily: Family.Regular,
    fontSize: 15,
    marginBottom: 5,
  },
  nameInput: {
    borderBottomWidth: 1,
    borderColor: "rgba(0,0,0,.3)",
    // paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 5,
    color: Colours.black,
    fontFamily: Family.Regular,
    flexDirection: "row",
    alignItems: "center",
    height: 45

  },
  genderSelection: {
    marginBottom: 20,
  },
  genderOptionsContainer: {
    flexDirection: 'row',
  },
  genderOption: {
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 20,
    padding: 10,
    marginRight: 10,
  },
  genderOptionSelected: {
    backgroundColor: theme.colors.buttonBG,
    borderColor: theme.colors.buttonBG,
  },
  genderOptionText: {
    color: 'black',
    fontFamily: Family.Regular,
  },
  genderOptionTextSelected: {
    color: 'white',
    fontFamily: Family.Regular,
  },
  datePicker: {
    flexDirection: 'row',
    // justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    borderBottomWidth: 1,
    borderColor: "rgba(0,0,0,.3)",
    borderRadius: 5,
  },
  dateText: {
    color: Colours.black,
    fontFamily: Family.Regular,
  },
  place: {
    fontSize: 14,
    fontFamily: Family.Medium,
    color: Colours.TextGrayColour,
    marginVertical: 10,
  },
  createProfileButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: 50,
    paddingVertical: 15,
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 100,
    width: '50%',
  },
  createProfileButtonText: {
    color: 'white',
    fontFamily: Family.SemiBold,
  },
  modalContainer: {
    padding: 10,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontFamily: Family.Medium,
    color: Colours.TextGrayColour,
  },
  modalCloseButton: {
    padding: 5,
  },
  modalCloseButtonText: {
    fontFamily: Family.Medium,
    color: Colours.TextGrayColour,
  },
  modalInput: {
    borderBottomWidth: 1,
    borderColor: theme.colors.buttonBG,
    padding: 10,
    borderRadius: 5,
    color: Colours.black,
    fontFamily: Family.Regular,
    marginBottom: 10,
  },
  modalPlaceText: {
    fontSize: 14,
    fontFamily: Family.Medium,
    color: Colours.TextGrayColour,
    marginVertical: 10,
  },
});

export default CreateProfile;
