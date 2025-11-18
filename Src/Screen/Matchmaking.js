import { View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet, FlatList, Modal, Alert, Switch, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import { globalStyles } from '../utils/GlobalStyles'
import CustomTextInput, { CustomTextInput2 } from '../components/CustomTextInput'
import PageHeader from '../components/PageHeader'
import DatePicker from 'react-native-date-picker'
import Colours from '../Assets/Colours'
import Family from '../Utilities/Family'
import { CustomButton } from '../components/CustomButton'
import axios from 'axios'
import theme from '../utils/theme'
import KundliDetails from './KundliDetails'
import { ApiCall2, ApiCall3 } from './ApiCall'
import { SvgXml } from 'react-native-svg'
// import { CustomTextInput } from '../components/CustomTextInput'

const MatchMaking = ({navigation}) => {
    const [ boyname,setBoyname]=useState()
    const [ boybirthplac,setboybirthPlace]=useState()
    const [ boyTime,setBoyTime]=useState(new Date())
    const [ boywatch,setBoywatch]=useState(new Date())
    const [ girlwatch,setGirlwatch]=useState(new Date())
    const [ pageType,setPaytype]=useState(1);
    const [girlName, setGirlName] = useState('');
    const [girlBirthPlace, setGirlBirthPlace] = useState('');
    const [girlTime, setGirlTime] = useState(new Date());
    const  [ open,setOpen]=useState()
    const [ opens, setOpens]=useState()
    const [city, setCity] = useState('');
  const [places, setPlaces] = useState([]);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const [latitude, setLatitude] = useState(null);
  const [allbdasha,setAllbdasha]=useState()
  const [bselecteddasha,setbSelecteddasha]=useState('mahadasha')
  const [allgdasha,setAllgdasha]=useState()
  const [bTransit, setbTransit] = useState([]);
  const [gTransit, setgTransit] = useState([]);
  const [PlanetDatab, setPlanetDatab] = useState([]);
  const [PlanetDatag, setPlanetDatag] = useState([]);

  const [gselecteddasha,setgSelecteddasha]=useState('mahadasha')

  const [activetab,setAcitvetab]=useState('matching')
  const [activeb,setActiveb]=useState("Lagna")
  const toggleLanguage = () => {
    setIsHindi(previousState => !previousState);
    setLang(isHindi ? 'en' : 'hi');  // Set language based on toggle
  };
  const [lang,setLang]=useState('hi');
  const [longitudeg, setLongitudeg] = useState(null);
  const [latitudeg, setLatitudeg] = useState(null);
  const [openPOBModal, setopenPOBModal] = useState(false);
  const [chartype, setchatrype] = useState('D1');

  const [POB, setPOB] = useState('');
  const [POB2, setPOB2] = useState('');
  const [agregate,setAgregate]=useState();
  const [rajjuvedha,setRajjuvedha]=useState();
  const [ nakshatra,setNaksharta]=useState();
  const [papasamaya,setPapasmaya]=useState();
  const [ data,setData]=useState();
  const [ loading,setLoading]=useState(false)


  // useEffect(()=>{
  //  console.log(pageType)
  // },[pageType])






   
  const getmatch = async () => {
    try {
      setLoading(true);
  
      const formatNumber = (num) => num.toString().padStart(2, "0");
  
      let data = null,
        agregate = null,
        rajjuvedha = null,
        papasamaya = null,
        nakt = null;
  
      // Example fallback values
      const defaultLatitude = "28.6139";
      const defaultLongitude = "77.2090";
      const defaultDate = "01/01/1990";
      const defaultTime = "12:00";
  
      // Replace null/undefined values with example data
      const boyDob = boyTime
        ? `${formatNumber(boyTime.getDate())}/${formatNumber(boyTime.getMonth() + 1)}/${boyTime.getFullYear()}`
        : defaultDate;
      const boyTob = boywatch
        ? `${formatNumber(boywatch.getHours())}:${formatNumber(boywatch.getMinutes())}`
        : defaultTime;
      const girlDob = girlTime
        ? `${formatNumber(girlTime.getDate())}/${formatNumber(girlTime.getMonth() + 1)}/${girlTime.getFullYear()}`
        : defaultDate;
      const girlTob = girlwatch
        ? `${formatNumber(girlwatch.getHours())}:${formatNumber(girlwatch.getMinutes())}`
        : defaultTime;
  
      const boyLat = latitude || defaultLatitude;
      const boyLon = longitude || defaultLongitude;
      const girlLat = latitudeg || defaultLatitude;
      const girlLon = longitudeg || defaultLongitude;
      const apiKey = "c7cd440e-d66f-5f58-ad49-851639299609";
      const langParam = lang || "en";
  
      const commonParams = `boy_dob=${boyDob}&boy_tob=${boyTob}&boy_tz=5.5&boy_lat=${boyLat}&boy_lon=${boyLon}&girl_dob=${girlDob}&girl_tob=${girlTob}&girl_tz=5.5&girl_lat=${girlLat}&girl_lon=${girlLon}&api_key=${apiKey}&lang=${langParam}`;
  
      const fetchData = async (url) => {
        try {
          const response = await axios.get(url);
          return response?.data;
        } catch (error) {
          console.error(`Error fetching data from ${url}:`, error);
          return null; // Return null if there's an error
        }
      };
  
      // Fetch all matching data
      data = await fetchData(`https://api.vedicastroapi.com/v3-json/matching/ashtakoot-with-astro-details?${commonParams}`);
      agregate = await fetchData(`https://api.vedicastroapi.com/v3-json/matching/aggregate-match?${commonParams}`);
      rajjuvedha = await fetchData(`https://api.vedicastroapi.com/v3-json/matching/rajju-vedha-details?${commonParams}`);
      papasamaya = await fetchData(`https://api.vedicastroapi.com/v3-json/matching/papasamaya-match?${commonParams}`);
      nakt = await fetchData(`https://api.vedicastroapi.com/v3-json/matching/nakshatra-match?${commonParams}`);
  
      // Set state
      setNaksharta(nakt);
      setPapasmaya(papasamaya);
      setData(data?.response);
      console.log(data?.response,"mmm")
      setPaytype(3);
      setRajjuvedha(rajjuvedha);
      setAgregate(agregate);
      setLoading(false);
  
      // Fetch Dasha for Boy
      ApiCall2("https://api.vedicastroapi.com/v3-json/dashas/current-mahadasha-full", {
          day: boyTime?.getDate() || '01',
          month: (boyTime?.getMonth() + 1) || '01',
          year: boyTime?.getFullYear() || 1990,
          hour: boywatch?.getHours() || 12,
          min: boywatch?.getMinutes() || '00',
          lat: boyLat,
          lon: boyLon,
          tzone: 5.5,
          lang: langParam,
        
      }).then((response) => {
        console.log("Boy's Dasha:", response);
        setAllbdasha(response);
      });
  
      // Fetch Dasha for Girl
      ApiCall2("https://api.vedicastroapi.com/v3-json/dashas/current-mahadasha-full", {
          day: girlTime?.getDate() || '01',
          month: (girlTime?.getMonth() + 1) || '01',
          year: girlTime?.getFullYear() || 1990,
          hour: girlwatch?.getHours() || 12,
          min: girlwatch?.getMinutes() || '00',
          lat: girlLat,
          lon: girlLon,
          tzone: 5.5,
          lang: langParam,
        
      }).then((response) => {
        console.log("Girl's Dasha:", response);
        setAllgdasha(response);
      });

      ApiCall2("https://api.vedicastroapi.com/v3-json/horoscope/planet-details", {
        day: boyTime?.getDate() || '01',
        month: (boyTime?.getMonth() + 1) || '01',
        year: boyTime?.getFullYear() || 1990,
        hour: boywatch?.getHours() || 12,
        min: boywatch?.getMinutes() || '00',
        lat: boyLat,
        lon: boyLon,
        tzone: 5.5,
        lang: langParam,
      
    }).then((response) => {
      console.log("Boy's pll:", response);
      setPlanetDatab(Object?.values(response));
    });

    // Fetch Dasha for Girl
    ApiCall2("https://api.vedicastroapi.com/v3-json/horoscope/planet-details", {
        day: girlTime?.getDate() || '01',
        month: (girlTime?.getMonth() + 1) || '01',
        year: girlTime?.getFullYear() || 1990,
        hour: girlwatch?.getHours() || 12,
        min: girlwatch?.getMinutes() || '00',
        lat: girlLat,
        lon: girlLon,
        tzone: 5.5,
        lang: langParam,
      
    }).then((response) => {
      console.log("pla:", response);
      setPlanetDatag(Object?.values(response));
    });
  
      // Fetch Chart for Boy
      ApiCall3("https://api.vedicastroapi.com/v3-json/horoscope/chart-image", {
        div: chartype,
        day: girlTime?.getDate() || '01',
          month: (girlTime?.getMonth() + 1) || '01',
          year: girlTime?.getFullYear() || 1990,
          hour: girlwatch?.getHours() || 12,
          min: girlwatch?.getMinutes() || '00',
          lat: girlLat,
          lon: girlLon,
          tzone: 5.5,
          lang: langParam,
      }).then((response) => {
        // console.log(
        //   response?.replace(/color:undefined;/g, "color:black;").replace(/fill:undefined;/g, "fill:black;"),
        //   "Boy's Transit Chart"
        // );
        setgTransit(response);
      });
  
      // Fetch Chart for Girl
      ApiCall3("https://api.vedicastroapi.com/v3-json/horoscope/chart-image", {
        div: chartype,
        day: boyTime?.getDate() || '01',
        month: (boyTime?.getMonth() + 1) || '01',
        year: boyTime?.getFullYear() || 1990,
        hour: boywatch?.getHours() || 12,
        min: boywatch?.getMinutes() || '00',
        lat: boyLat,
        lon: boyLon,
        tzone: 5.5,
        lang: langParam,
      }).then((response) => {
        console.log(
          response?.replace(/color:undefined;/g, "color:black;").replace(/fill:undefined;/g, "fill:black;"),
          "Girl's Transit Chart"
        );
        setbTransit(response);
      });  
      console.log("Rajju Vedha:", rajjuvedha);
      console.log("Papasamaya:", papasamaya);
    } catch (error) {
      setLoading(false);
      console.error("Unexpected error in getmatch:", error);
    }
  };

  
  
  
//   // getmatch()
  useEffect(()=>{
    if(pageType==3){
      getmatch()
    }
  },[pageType,lang,chartype])

  const handleCityChange = text => {
    setPOB(text);
    if (text.length > 4) {
      fetch(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${text}}.json?access_token=pk.eyJ1IjoiYXN0cm93aXNkb20iLCJhIjoiY2xoYmhheHdoMHJuZDNkbnM2ZGo1a3N1aSJ9.fRwqQFdkcdTxkBXXayi-BQ`,
      )
        .then(response => response.json())
        .then(data => {
          setPlaces(data.features);
        });
    } else {
      setPlaces([]);
    }
  };

  const PlanetTable = ({ item ,index}) => (
    <View style={{ width: '100%' }}>
      <View style={{ flexDirection: 'row', width: '100%' ,backgroundColor:index%2==0?"white":'rgba(255,255,0,.2)'}}>
        <Text
          style={{
            width: 73,
            marginVertical: 5,
            fontSize: 12,
            textAlign: 'center',
            color: Colours.TextDarkColour
          }}>
          {item.full_name}
        </Text>
        <Text style={styles.tableRow}>{item.zodiac}</Text>
        <Text style={styles.tableRow}>{item.zodiac_lord}</Text>
        <Text numberOfLines={1} style={styles.tableRow}>
          {Number(item.local_degree).toFixed(2)}

        </Text>
        <Text numberOfLines={1} style={styles.tableRow}>
          {item.house}
        </Text>
      </View>
    </View>
  );

  const handleCityChange2 = text => {
    setPOB2(text);
    if (text.length > 4) {
      fetch(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${text}}.json?access_token=pk.eyJ1IjoiYXN0cm93aXNkb20iLCJhIjoiY2xoYmhheHdoMHJuZDNkbnM2ZGo1a3N1aSJ9.fRwqQFdkcdTxkBXXayi-BQ`,
      )
        .then(response => response.json())
        .then(data => {
          setPlaces(data.features);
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
    setSelectedPlace(place);
    setopenPOBModal(false);
  };
  const handlePlaceSelect2 = place => {
    setLongitudeg(place.center[0]);
    setLatitudeg(place.center[1]);
    setPOB2(place.place_name);
    setPlaces([]);
    setSelectedPlace(place);
    setopenPOBModal(false);
  };
  
  const TableRow = ({ label, value }) => (
   (label!=="bot_response"&& label!=="boy_planetary_details"&&label!=="girl_planetary_details")&& 
   <View style={[{flexDirection:"column",marginVertical:10,justifyContent:"center",alignItems:"center"}]}>
      <Text style={[globalStyles.text,{marginBottom:5}]}>{label?.toUpperCase()}</Text>
      {/* <Text style={styles.value}>{value?.}</Text> */}
      {/* <View style={{height:"100%"}} > */}
      {Object.entries(value).map(([key, value]) => (
        <View key={key} style={[styles.row,{paddingHorizontal:3,borderWidth:.5,borderColor:theme.colors.primary,paddingVertical:3,borderRadius:2}]}>
          <Text style={[globalStyles.text2,]}>{key?.toString()?.replace("_"," ")}</Text>
          <Text style={[globalStyles.text2]}>{value.toString()}</Text>
        </View>
      ))}
      {/* </View> */}
    </View>
  );

  const [isHindi, setIsHindi] = useState(false);  // Toggle state for Hindi

  // Function to toggle between languages


  return (
    <View style={{backgroundColor:'white'}}>

     <View style={[globalStyles.rowflex,{paddingHorizontal:10}]}>
     <PageHeader name={'Match Making'} navigation={navigation}/>
    {(loading&&pageType==3)?<ActivityIndicator size={'large'} />:<View style={{flexDirection:"row",alignItems:'center'}}>
      <Text style={[globalStyles.text,{marginRight:5}]}>{'En'}</Text>
      <Switch
        onValueChange={toggleLanguage}
        value={isHindi}
        />
              <Text style={[globalStyles.text]}>{'हिं'}</Text>
    </View>}
     </View>
    <View style={[globalStyles.container,{paddingHorizontal:5}]}>

      {/* <Text>MatchMaking</Text> */}
      {/* <PageHeader name={"Match Making"} navigation={navigation}/> */}
     {pageType==1?
      <ScrollView contentContainerStyle={{marginVertical:5,paddingBottom:80}}>
          <Text style={[globalStyles.text2,{fontWeight:"bold",marginTop:10}]}>Boy Name<Text style={{color:"red",fontWeight:"bold"}}>*</Text></Text>
          <CustomTextInput2 value={boyname} setValue={setBoyname} placeholder={"Boy Name"} label={"Boy Name"} mandatory={true} />
      <Text style={[globalStyles.text2,{fontWeight:"bold",marginTop:10}]}>Birth Day<Text style={{color:"red",fontWeight:"bold"}}>*</Text></Text>

      <View style={{flexDirection: 'row'}}>
            <TouchableOpacity
            //   style={styles.Button}
            style={{backgroundColor:"white",borderRadius:10,elevation:1,marginVertical:5,padding:12,width:"100%"}}
            onPress={() => setOpen(true)}>
              <Text style={[globalStyles.text]}>
                {boyTime.getDate() +
                  '/' +
                  (boyTime.getMonth() + 1) +
                  '/' +
                  boyTime.getFullYear()}
              </Text>

              {/* <Text>Change Date</Text> */}
            </TouchableOpacity>
            <DatePicker
              modal
              open={open}
              date={boyTime}
              mode="date"
              onConfirm={date => {
                setOpen(false);
                setBoyTime(date);
              }}
              // onDateChange={setDOB}
              onCancel={() => {
                setOpen(false);
              }}
              />
          </View>

          <Text style={[globalStyles.text2,{fontWeight:"bold",marginTop:10}]}>Birth Time<Text style={{color:"red",fontWeight:"bold"}}>*</Text></Text>

          <View style={{flexDirection: 'row'}}>
            <TouchableOpacity
                        style={{backgroundColor:"white",borderRadius:10,elevation:1,marginVertical:5,padding:12,width:"100%"}}

                        onPress={() => setOpens(true)}>
              <Text style={[globalStyles.text]}>
                {boywatch.getHours() + ':' + boywatch.getMinutes()}
              </Text>
            </TouchableOpacity>
            <DatePicker
              modal
              open={opens}
              date={boywatch}
              mode="time"
              onConfirm={boywatch => {
                setOpens(false);
                setBoywatch(boywatch);
              }}
              onCancel={() => {
                setOpens(false);
              }}
              />
          </View>
          {/* <View style={styles.inputBox}> */}
          {/* <Text style={styles.inputTitle}>Place of Birth*</Text> */}
          <Text style={[globalStyles.text2,{fontWeight:"bold",marginTop:10}]}>Birth Place<Text style={{color:"red",fontWeight:"bold"}}>*</Text></Text>

          <TextInput
                style={styles.nameInput}
                value={POB}
                placeholder="Place of birth"
                onChangeText={handleCityChange}
                placeholderTextColor={Colours.TextDarkColour}
                />
              <FlatList
                data={places}
                renderItem={({item}) => (
                  <TouchableOpacity
                  onPress={() => handlePlaceSelect(item)}
                  style={{marginLeft: 36}}>
                    <Text
                      style={{
                        fontSize: 14,
                        fontFamily: Family.Medium,
                        color: Colours.TextGrayColour,
                        marginVertical: 10,
                      }}>
                      {item.place_name}
                    </Text>
                  </TouchableOpacity>
                )}
                />
          
      
      <Modal visible={openPOBModal}>
            <View style={{margin: -5, marginTop: 15}}>
              <View style={{flexDirection: 'row'}}>
                <Text style={[styles.inputTitle, {textAlign: 'center'}]}>
                  Enter Place of Birth
                </Text>
                <TouchableOpacity
                  style={{position: 'absolute', right: 10}}
                  onPress={() => setopenPOBModal(false)}>
                  <Text
                    style={{
                      fontFamily: Family.Medium,
                      color: Colours.TextGrayColour,
                    }}>
                    Close
                  </Text>
                </TouchableOpacity>
              </View>
              <TextInput
                style={styles.nameInput}
                value={POB}
                placeholder="Place of birth"
                onChangeText={handleCityChange}
                placeholderTextColor={Colours.TextDarkColour}
                />
              <FlatList
                data={places}
                renderItem={({item}) => (
                  <TouchableOpacity
                  onPress={() => handlePlaceSelect(item)}
                  style={{marginLeft: 36}}>
                    <Text
                      style={{
                        fontSize: 14,
                        fontFamily: Family.Medium,
                        color: Colours.TextGrayColour,
                        marginVertical: 10,
                      }}>
                      {item.place_name}
                    </Text>
                  </TouchableOpacity>
                )}
                />
            </View>
          </Modal>
          <CustomButton onPressfuntion={()=>{
            if(!POB||!boyTime||!boywatch||!boyname){
              Alert.alert('Fill all fields')
            }
            else{
              setPaytype(2)
            }
          }} text={"Next"}marginTop={20}/>
      </ScrollView>: 
    pageType==2?(  <ScrollView contentContainerStyle={{marginVertical:5,paddingBottom:70}}>
      {/* Boy's information inputs */}
      <Text style={[globalStyles.text2,{fontWeight:"bold",marginTop:10}]}>Girl Name<Text style={{color:"red",fontWeight:"bold"}}>*</Text></Text>

      <CustomTextInput2 value={girlName} setValue={setGirlName} placeholder={"Girl Name"} label={"Girl Name"} mandatory={true} />
      <Text style={[globalStyles.text2,{fontWeight:"bold",marginTop:10}]}>Birth Day<Text style={{color:"red",fontWeight:"bold"}}>*</Text></Text>

      <View style={{flexDirection: 'row'}}>
        <TouchableOpacity
          style={{backgroundColor:"white",borderRadius:10,elevation:1,marginVertical:5,padding:12,width:"100%"}}
          onPress={() => setOpen(true)}>
          <Text style={[globalStyles.text]}>
            {girlTime.getDate() + '/' + (girlTime.getMonth() + 1) + '/' + girlTime.getFullYear()}
          </Text>
        </TouchableOpacity>
        <DatePicker
          modal
          open={open}
          date={girlTime}
          mode="date"
          onConfirm={date => {
            setOpen(false);
            setGirlTime(date);
          }}
          onCancel={() => {
            setOpen(false);
          }}
          />
      </View>

      <Text style={[globalStyles.text2,{fontWeight:"bold",marginTop:10}]}>Birth Time<Text style={{color:"red",fontWeight:"bold"}}>*</Text></Text>

      <View style={{flexDirection: 'row'}}>
        <TouchableOpacity
          style={{backgroundColor:"white",borderRadius:10,elevation:1,marginVertical:5,padding:12,width:"100%"}}
          onPress={() => setOpens(true)}>
          <Text style={[globalStyles.text]}>
            {girlwatch.getHours() + ':' + girlwatch.getMinutes()}
          </Text>
        </TouchableOpacity>
        <DatePicker
          modal
          open={opens}
          date={girlwatch}
          mode="time"
          onConfirm={time => {
            setOpens(false);
            setGirlwatch(time);
          }}
          onCancel={() => {
            setOpens(false);
          }}
          />
      </View>

      <Text style={[globalStyles.text2,{fontWeight:"bold",marginTop:10}]}>Birth Place<Text style={{color:"red",fontWeight:"bold"}}>*</Text></Text>

      <TextInput
            style={styles.nameInput}
            value={POB2}
            placeholder="Place of birth"
            onChangeText={handleCityChange2}
            placeholderTextColor={"#666"} // Replace Colours.TextDarkColour with the actual color code
            />
          <FlatList
            data={places}
            renderItem={({item}) => (
              <TouchableOpacity
              onPress={() => handlePlaceSelect2(item)}
              style={{marginLeft: 36}}>
                <Text style={{fontSize: 14, fontFamily: "Arial", color: "#999", marginVertical: 10}}>
                  {item.place_name}
                </Text>
              </TouchableOpacity>
            )}
            />
      <Modal visible={openPOBModal}>
        <View style={{margin: -5, marginTop: 15}}>
          <View style={{flexDirection: 'row'}}>
            <Text style={[styles.inputTitle, {textAlign: 'center'}]}>
              Enter Place of Birth
            </Text>
            <TouchableOpacity
              style={{position: 'absolute', right: 10}}
              onPress={() => setopenPOBModal(false)}>
              <Text style={{fontFamily: "Arial", color: "#999"}}>Close</Text>
            </TouchableOpacity>
          </View>
          <TextInput
            style={styles.nameInput}
            value={POB2}
            placeholder="Place of birth"
            onChangeText={handleCityChange2}
            placeholderTextColor={"#666"} // Replace Colours.TextDarkColour with the actual color code
            />
          <FlatList
            data={places}
            renderItem={({item}) => (
              <TouchableOpacity
                onPress={() => handlePlaceSelect2(item)}
                style={{marginLeft: 36}}>
                <Text style={{fontSize: 14, fontFamily: "Arial", color: "#999", marginVertical: 10}}>
                  {item.place_name}
                </Text>
              </TouchableOpacity>
            )}
            />
        </View>
      </Modal>

      {/* Girl's information inputs */}

      
      {<CustomButton loading={loading} onPressfuntion={() => getmatch()} text={"Submit"} marginTop={20} />}
      {!loading&&<CustomButton onPressfuntion={() => setPaytype(1)} text={"Back"} marginTop={20} />}

    </ScrollView>):
    <ScrollView style={{paddingBottom:30,flex:1,marginTop:-20}}>
    <View style={[globalStyles.rowflex]}>
     <CustomButton onPressfuntion={()=>setAcitvetab('matching')} width={'30%'} textStyle={{fontSize:13}} text={'Matching'} style={{paddingHorizontal:6,paddingVertical:3,backgroundColor:activetab=="matching"?theme.colors.primary:theme.colors.buttonBG}}/>
      <CustomButton onPressfuntion={()=>setAcitvetab('boy')} width={'30%'} textStyle={{fontSize:13}} text={'Boy Kundali'} style={{paddingHorizontal:6,paddingVertical:3,backgroundColor:activetab=="boy"?theme.colors.primary:theme.colors.buttonBG}}/>
      <CustomButton onPressfuntion={()=>setAcitvetab('girl')} width={'30%'} textStyle={{fontSize:13}} text={'Girl Kundali'} style={{paddingHorizontal:6,paddingVertical:3,backgroundColor:activetab=="girl"?theme.colors.primary:theme.colors.buttonBG}}/>
    </View>
    { (activetab=='boy'||activetab=='girl')&&
    <View style={{flex:1}}>
   <View style={[globalStyles.rowflex, { justifyContent: 'flex-start' }]}>
  <TouchableOpacity 
    onPress={() => setActiveb('Dasha')} 
    style={{
      borderBottomWidth: activeb === 'Dasha' ? 2 : 1, 
      borderBottomColor: activeb === 'Dasha' ? 'orange' : 'rgba(0, 0, 0, 0.5)', 
      width: '32.5%', 
      alignItems: 'center', 
      paddingBottom: 5
    }}>
    <Text style={globalStyles.text}>Dasha</Text>
  </TouchableOpacity>

  <TouchableOpacity 
    onPress={() => {setActiveb('Lagna'); setchatrype('D1')}} 
    style={{
      borderBottomWidth: activeb === 'Lagna' ? 2 : 1, 
      borderBottomColor: activeb === 'Lagna' ? 'orange' : 'rgba(0, 0, 0, 0.5)', 
      width: '32.5%', 
      alignItems: 'center', 
      paddingBottom: 5
    }}>
    <Text style={globalStyles.text}>Lagna</Text>
  </TouchableOpacity>

  <TouchableOpacity 
    onPress={() => {setActiveb('Navsama'); setchatrype('D9')}} 
    style={{
      borderBottomWidth: activeb === 'Navsama' ? 2 : 1, 
      borderBottomColor: activeb === 'Navsama' ? 'orange' : 'rgba(0, 0, 0, 0.5)', 
      width: '33%', 
      alignItems: 'center', 
      paddingBottom: 5
    }}>
    <Text style={globalStyles.text}>Navsama</Text>
  </TouchableOpacity>
</View>

         {activeb=='Dasha'&&<View style={{flex:1,marginTop:10}}>
         <ScrollView contentContainerStyle={{}} horizontal={true}>
          {allbdasha&&
            Object.keys(allbdasha)?.filter((ite)=>!ite?.includes('order'))?.map((item)=>(
            <TouchableOpacity onPress={()=>setbSelecteddasha(item)} style={[{padding:10,borderRadius:10,borderWidth:1,borderColor:theme.colors.primary,marginRight:10,backgroundColor:bselecteddasha==item?theme.colors.primary:'white'}]}>
<Text style={[globalStyles.text, { color: bselecteddasha == item ? "white" : "black" }]}>
  {item.charAt(0).toUpperCase() + item.slice(1).toLowerCase()}
</Text>
            </TouchableOpacity>
            ))
          }
          </ScrollView>

          <View style={{marginTop:10,borderColor:'black',}}>
          {allbdasha&& allbdasha?.[bselecteddasha]?.map((item,index)=>(
              <View style={[globalStyles.rowflex,{justifyContent:"center",borderBottomWidth:1,width:"95%",borderLeftWidth:1,marginLeft:15,borderRightWidth:1,borderTopWidth:index==0?1:0,backgroundColor:index%2==0?"white":'rgba(255,255,0,.2)'}]}>
                <View style={{width:"30%",borderColor:'black',}}>
                 <Text style={[globalStyles.text]}>{item?.name}
                 </Text>
                </View>
                <View style={{width:1,backgroundColor:'black',height:'100%',marginHorizontal:5}}></View>
                <View style={{width:"30%",borderColor:'black',paddingVertical:5,paddingHorizontal:5}}>
                <Text style={[globalStyles.text2]}>{item?.start?.toString()?.replace('GMT+0000 (Coordinated Universal Time)','')}
                </Text>
                </View>
                <View style={{width:1,backgroundColor:'black',height:'100%',marginHorizontal:5}}></View>

                <View style={{width:"32%",borderColor:'black',paddingVertical:5,paddingHorizontal:5,}}>
                 <Text style={[globalStyles.text2]}>{item?.end?.toString()?.replace('GMT+0000 (Coordinated Universal Time)','')}
                 </Text>
                </View>
              </View>
           ))}
          </View>
         </View>}
         {(activeb=='Lagna'||activeb=='Navsama')&&
                  <View style={{marginTop:10,justifyContent:'center',alignItems:'center',flex:1}}>
                    <ScrollView contentContainerStyle={{alignItems:'center'}}>


                     {activetab=="boy"?<SvgXml xml={bTransit?.length > 207 && bTransit?.substring(203)?.replace(/color:undefined;/g, 'color:black;').replace(/fill:undefined;/g, 'fill:black;')} />:
                   <SvgXml xml={gTransit?.length > 207 && gTransit?.substring(203)?.replace(/color:undefined;/g, 'color:black;').replace(/fill:undefined;/g, 'fill:black;')} />
         }
         <View style={[styles.TableContainer,]}>
  <View style={styles.TableTop}>
    <Text style={styles.TableHeading1}>Planet</Text>
    <Text style={styles.TableHeading}>Sign</Text>
    <Text style={styles.TableHeading}>Lord</Text>
    <Text style={styles.TableHeading}>Degree</Text>
    <Text style={styles.TableHeading}>House</Text>
  </View>
  <FlatList contentContainerStyle={{paddingBottom:100}} data={(activetab=='boy'?PlanetDatab:PlanetDatag)?.slice(0, 10)} renderItem={PlanetTable} />
</View>
</ScrollView>

                  </View>
}
      </View>}
      {activetab=='matching'&&<View>
        <View style={[globalStyles.box,{backgroundColor:'rgba(255,255,0,.2)'}]}>
        <Text style={[globalStyles.text2,{color:'black'}]}>{data?.bot_response}</Text>
      </View>
      {/* <View style={[globalStyles.box,{backgroundColor:'black'}]}>
        <Text style={[globalStyles.text2,{color:'white'}]}>{nakshatra?.response?.bot_response}</Text>
      </View> */}
    
    <View style={[globalStyles.rowflex,{paddingHorizontal:8,borderBottomWidth:1,borderColor:'black',paddingVertical:5,backgroundColor:'rgba(0,0,0,.1)',paddingVertical:8}]}>
      <Text style={[globalStyles.text2,{width:"28%"}]}>Gun</Text>
      <Text style={[globalStyles.text2,{width:"20%"}]}>Score</Text>
      <Text style={[globalStyles.text2,{width:"28%"}]}>Boy</Text>
      <Text style={[globalStyles.text2,{width:"28%"}]}>Girl</Text>

       </View>
     {['varna','vasya','tara','yoni','grahamaitri','gana','bhakoot','nadi']?.map((item,index)=>(
      <View style={[globalStyles.rowflex,{paddingHorizontal:8,borderBottomWidth:1,borderColor:'rgba(0,0,0,.2)',paddingVertical:5,backgroundColor:index%2==0?"white":'rgba(255,255,0,.2)'}]}>
      <Text style={[globalStyles.text2,{width:"28%"}]}>{item}</Text>
      <Text style={[globalStyles.text2,{width:"10%"}]}>{data?.[item]?.[item]}</Text>
      <Text style={[globalStyles.text2,{width:"10%"}]}>{data?.[item]?.full_score}</Text>
      {item=='grahamaitri'?<Text style={[globalStyles.text2,{width:"28%"}]}>{data?.[item]?.["boy_lord"]}</Text>:item=="bhakoot"?<Text style={[globalStyles.text2,{width:"28%"}]}>{data?.[item]?.["boy_rasi_name"]}</Text>:<Text style={[globalStyles.text2,{width:"28%"}]}>{data?.[item]?.["boy_"+item]}</Text>}
      {item=='grahamaitri'?<Text style={[globalStyles.text2,{width:"28%"}]}>{data?.[item]?.["girl_lord"]}</Text>:item=="bhakoot"?<Text style={[globalStyles.text2,{width:"28%"}]}>{data?.[item]?.["girl_rasi_name"]}</Text>:<Text style={[globalStyles.text2,{width:"28%"}]}>{data?.[item]?.["girl_"+item]}</Text>}

       </View>
     ))}
      </View>}
      </ScrollView>}
      
</View>
    </View>
  )
}

const styles = StyleSheet.create({
  inputTitle: {
    fontSize: 20,
    marginLeft: 36,
    marginBottom: 12,
    color: Colours.TextDarkColour,
    fontFamily: Family.Medium,
    },
  
    place: {
      fontSize: 16,
      marginTop: 5,
      marginBottom: 5,
      color: Colours.TextDarkColour,
    },
    inputBox: {
      width: '100%',
      marginBottom: 1,
    },
    genderSelection: {
      flexDirection: 'row',
      marginTop: 11,
      alignItems: 'center',
      marginLeft: 39,
    },
    genderOption: {
      borderWidth: 1,
      borderColor: 'gray',
      borderRadius: 5,
      padding: 10,
      marginRight: 10,
    },
    genderOptionSelected: {
      backgroundColor: 'gray',
    },
    tableRow: {
      width: 65,
      borderColor: Colours.GrayColor,
      borderLeftWidth: 1,
      textAlign: 'center',
      // marginVertical:5,
      paddingVertical: 10,
      fontSize: 12,
      color: Colours.TextDarkColour
    },
    TableContainer: {
      margin: 8,
      borderColor: Colours.GrayColor,
      borderWidth: 2,
      // borderRadius: 10,
      padding: 5,
    },
    genderOptionText: {
      color: 'black',
      fontFamily: Family.Medium,
    },
    genderOptionTextSelected: {
      color: 'white',
      fontFamily: Family.Medium,
    },
    date: {
      marginHorizontal: 40,
      fontSize: 18,
      color: Colours.TextDarkColour,
      fontFamily: Family.Medium,
    },
    TableTop: {
      flexDirection: 'row',
      backgroundColor: theme.colors.primary,
      // margin: -5,
      padding: 5,
      // borderTopRightRadius:10,
      // borderTopLeftRadius:10,
    },
    TableHeading: {
      color: 'white',
      fontSize: 15,
      width: 65,
      borderColor: Colours.GrayColor,
      // borderLeftWidth: 1,
      paddingLeft: 5,
      textAlign: 'center',
      // marginVertical:4,
      paddingVertical: 5,
      alignSelf: 'center',
    },
    TableHeading1: {
      color: 'white',
      width: 55,
      paddingLeft: 5,
      textAlign: 'center',
      alignSelf: 'center',
    },
  
    container: {
      flex: 1,
      padding: 10,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 5,
      width:"100%"
    },
    label: {
      fontWeight: 'bold',
      marginRight: 5,
    },
    nameInput: {
      marginLeft: 5,
      borderColor: Colours.PrimaryColor,
      borderBottomWidth: 1,
      paddingBottom: -19,
      width: 320,
      color: Colours.TextDarkColour,
      fontFamily: Family.Medium,
    },
    Button: {
      borderRadius: 12,
      padding: 5,
    },
  });

export default MatchMaking