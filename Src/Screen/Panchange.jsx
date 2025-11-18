import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Switch } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons'; // Import icon library
import { globalStyles } from '../utils/GlobalStyles';
import { CustomButton } from '../components/CustomButton';
import PanchangeMonthly from './PanchangeMonthly';
import PageHeader from '../components/PageHeader';

const lightColors = [
  'rgba(255, 204, 204, 0.8)', // Light red
  'rgba(204, 255, 204, 0.8)', // Light green
  'rgba(204, 204, 255, 0.8)', // Light blue
  'rgba(255, 255, 204, 0.8)', // Light yellow
];

const PanchangScreen = ({navigation}) => {
  const [data, setData] = useState(null);
  const [active, setActive] = useState(true);
    const [isHindi, setIsHindi] = useState(false);  // Toggle state for Hindi
    const [loading,setLoading]=useState(false)
  const toggleLanguage = () => {
      setIsHindi(previousState => !previousState);
      setLang(isHindi ? 'en' : 'hi');  // Set language based on toggle
    };
    const [lang,setLang]=useState('en');


  useEffect(() => {
    const fetchPanchangData = async () => {
      try {
        const today = new Date();
        const formattedDate = `${today.getDate()}/${today.getMonth() + 1}/${today.getFullYear()}`; // Format as dd/mm/yyyy
        setLoading(true)
        const response = await fetch(
          `https://api.vedicastroapi.com/v3-json/panchang/panchang?api_key=c7cd440e-d66f-5f58-ad49-851639299609&date=${formattedDate}&tz=5.5&lat=11.2&lon=77.00&time=05:20&lang=${lang}`
        );
        const json = await response.json();
        setData(json?.response);
        console.log(json?.response,"repso")
        setLoading(false)
      } catch (error) {
        console.error(error);
      }
    };

    fetchPanchangData();
  }, [lang]);

  if (!data) {
    return <Text style={styles.loadingText}>Loading...</Text>;
  }

  return (
    <View style={{ height: "100%", backgroundColor: "white" }}>
        <View style={[globalStyles.rowflex,{paddingHorizontal:10}]}>
     <PageHeader name={'Mumbai Panchang'} navigation={navigation}/>
    {<View style={{flexDirection:"row",alignItems:'center'}}>
      <Text style={[globalStyles.text,{marginRight:5}]}>{'En'}</Text>
      <Switch
        onValueChange={toggleLanguage}
        value={isHindi}
        />
      <Text style={[globalStyles.text]}>{'हिं'}</Text>
    </View>}
     </View>
      <View style={[globalStyles.rowflex, { paddingHorizontal: 15, marginTop: 10 }]}>
        <CustomButton onPressfuntion={() => setActive(true)} style={{ width: "48%", opacity: active ? 1 : 0.5 }} text={data?.date} />
        <CustomButton onPressfuntion={() => setActive(false)} style={{ width: "48%", opacity: !active ? 1 : 0.5 }} text={"Monthly"} />
      </View>
      {active ? <ScrollView style={{paddingHorizontal:15}}>
        {/* <Text style={[globalStyles.text,{backgroundColor:'rgba(255,255,.0,.5)',textAlign:'center',paddingVertical:4,marginTop:4}]}>Mumbai Panchanj</Text> */}
        <View style={[globalStyles.rowflex, { alignItems: "baseline" }]}>
          {/* Day Box */}
          <View style={[styles.box, { backgroundColor: lightColors[0] ,width:'48%'}]}>
            <View style={styles.row}>
              <Icon name="today" size={20} color="black" />
              <Text style={[styles.subtitle, styles.blackText]}>Day</Text>
            </View>
            <Text style={[globalStyles.text, styles.blackText]}>{data?.day?.name}</Text>
          </View>
          <View style={[styles.box, { backgroundColor: lightColors[1] ,width:'48%'}]}>
            <View style={styles.row}>
              <Icon name="access-time" size={20} color="black" />
              <Text style={[styles.subtitle, styles.blackText]}>Abhijit Muhurta</Text>
            </View>
            <Text style={styles.blackText}>Start: {data?.advanced_details?.abhijit_muhurta?.start}</Text>
            <Text style={styles.blackText}>End: {data?.advanced_details?.abhijit_muhurta?.end}</Text>
          </View>
        </View>

        {/* Rahukaal Box */}
        <View style={[globalStyles.rowflex]}>
          <View style={[styles.box, {width:"50%", backgroundColor: lightColors[2] }]}>
            <View style={styles.row}>
              <Icon name="hourglass-top" size={20} color="black" />
              <Text style={[styles.subtitle, styles.blackText]}>Rahukaal</Text>
            </View>
            <Text style={styles.blackText}>{data?.rahukaal}</Text>
          </View>

          {/* Gulika Box */}
          <View style={[styles.box, { width:'49%', backgroundColor: lightColors[3] }]}>
            <View style={styles.row}>
              <Icon name="hourglass-bottom" size={20} color="black" />
              <Text style={[styles.subtitle, styles.blackText]}>Gulika</Text>
            </View>
            <Text style={styles.blackText}>{data?.gulika}</Text>
          </View>
        </View>

        {/* Yamakanta Box */}
        <View style={[styles.box, { backgroundColor: lightColors[0] }]}>
          <View style={styles.row}>
            <Icon name="watch-later" size={20} color="black" />
            <Text style={[styles.subtitle, styles.blackText]}>Yamakanta</Text>
          </View>
          <Text style={styles.blackText}>{data?.yamakanta}</Text>
        </View>

        {/* Tithi Box */}
        <View style={[styles.box, { backgroundColor: lightColors[1] }]}>
          <View style={styles.row}>
            <Icon name="calendar-today" size={20} color="black" />
            <Text style={[styles.subtitle, styles.blackText]}>Tithi</Text>
          </View>
          <Text style={styles.blackText}>{data?.tithi?.name} (Number: {data?.tithi?.number})</Text>
          <Text style={styles.blackText}>Type: {data?.tithi?.type}</Text>
          <Text style={styles.blackText}>Diety: {data?.tithi?.diety}</Text>
          <Text style={styles.blackText}>Start: {data?.tithi?.start}</Text>
          <Text style={styles.blackText}>End: {data?.tithi?.end}</Text>
          <Text style={styles.blackText}>Special: {data?.tithi?.special}</Text>
        </View>

        {/* Nakshatra Box */}
        <View style={[styles.box, { backgroundColor: lightColors[2] }]}>
          <View style={styles.row}>
            <Icon name="star" size={20} color="black" />
            <Text style={[styles.subtitle, styles.blackText]}>Nakshatra</Text>
          </View>
          <Text style={styles.blackText}>{data?.nakshatra?.name} (Number: {data?.nakshatra?.number})</Text>
          <Text style={styles.blackText}>Lord: {data?.nakshatra?.lord}</Text>
          <Text style={styles.blackText}>Diety: {data?.nakshatra?.diety}</Text>
          <Text style={styles.blackText}>Start: {data?.nakshatra?.start}</Text>
          <Text style={styles.blackText}>End: {data?.nakshatra?.end}</Text>
        </View>

        {/* Karana Box */}
        <View style={[styles.box, { backgroundColor: lightColors[3] }]}>
          <View style={styles.row}>
            <Icon name="hourglass-empty" size={20} color="black" />
            <Text style={[styles.subtitle, styles.blackText]}>Karana</Text>
          </View>
          <Text style={styles.blackText}>{data?.karana?.name} (Number: {data?.karana?.number})</Text>
          <Text style={styles.blackText}>Type: {data?.karana?.type}</Text>
          <Text style={styles.blackText}>Lord: {data?.karana?.lord}</Text>
          <Text style={styles.blackText}>Diety: {data?.karana?.diety}</Text>
          <Text style={styles.blackText}>Start: {data?.karana?.start}</Text>
          <Text style={styles.blackText}>End: {data?.karana?.end}</Text>
          <Text style={styles.blackText}>Special: {data?.karana?.special}</Text>
        </View>

        {/* Yoga Box */}
        <View style={[styles.box, { backgroundColor: lightColors[0] }]}>
          <View style={styles.row}>
            <Icon name="check-circle" size={20} color="black" />
            <Text style={[styles.subtitle, styles.blackText]}>Yoga</Text>
          </View>
          <Text style={styles.blackText}>{data?.yoga?.name} (Number: {data?.yoga?.number})</Text>
          <Text style={styles.blackText}>Start: {data?.yoga?.start}</Text>
          <Text style={styles.blackText}>End: {data?.yoga?.end}</Text>
          <Text style={styles.blackText}>Special: {data?.yoga?.special}</Text>
        </View>

        {/* Advanced Details */}
        <View style={styles.box}>
  <View style={styles.row}>
    <Icon name="details" size={20} color="black" />
    <Text style={[styles.subtitle, styles.blackText]}>Advanced Details</Text>
  </View>

  {/* Basic Details */}
  <Text style={styles.blackText}>Sunrise: {data?.advanced_details?.sun_rise}</Text>
  <Text style={styles.blackText}>Sunset: {data?.advanced_details?.sun_set}</Text>
  <Text style={styles.blackText}>Moonrise: {data?.advanced_details?.moon_rise}</Text>
  <Text style={styles.blackText}>Moonset: {data?.advanced_details?.moon_set}</Text>

  {/* Masa Details */}
  <Text style={styles.blackText}>Amanta Name: {data?.advanced_details?.masa?.amanta_name}</Text>
  <Text style={styles.blackText}>Paksha: {data?.advanced_details?.masa?.paksha}</Text>
  <Text style={styles.blackText}>Ritu: {data?.advanced_details?.masa?.ritu} ({data?.advanced_details?.masa?.ritu_tamil})</Text>

  {/* Year Details */}
  <Text style={styles.blackText}>Kali Year: {data?.advanced_details?.years?.kali}</Text>
  <Text style={styles.blackText}>Saka Year: {data?.advanced_details?.years?.saka}</Text>
  <Text style={styles.blackText}>Vikram Samvat: {data?.advanced_details?.years?.vikram_samvaat}</Text>

  {/* Additional Details */}
  <Text style={styles.blackText}>Moon Yogini Nivas: {data?.advanced_details?.moon_yogini_nivas}</Text>
  <Text style={styles.blackText}>Ahargana: {data?.advanced_details?.ahargana}</Text>
  <Text style={styles.blackText}>Next Full Moon: {data?.advanced_details?.next_full_moon}</Text>
  <Text style={styles.blackText}>Next New Moon: {data?.advanced_details?.next_new_moon}</Text>
  <Text style={styles.blackText}>Day (Vaara): {data?.advanced_details?.vaara}</Text>
  <Text style={styles.blackText}>Disha Shool: {data?.advanced_details?.disha_shool}</Text>

  {/* Auspicious Timings */}
  <Text style={styles.blackText}>
    Abhijit Muhurta: {data?.advanced_details?.abhijit_muhurta?.start} - {data?.advanced_details?.abhijit_muhurta?.end}
  </Text>
</View>

      </ScrollView> : <PanchangeMonthly setLoading={setLoading} lang={lang} loading={loading} active={active} />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    marginBottom: 100,
  },
  loadingText: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 20,
  },
  box: {
    marginVertical: 5,
    borderRadius: 5,
    padding: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  subtitle: {
    marginLeft: 5,
    fontWeight: 'bold',
  },
  blackText: {
    color: 'black', // Set text color to black
    marginTop:5
  },
});

export default PanchangScreen;
