import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Switch,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {globalStyles} from '../utils/GlobalStyles';
import Header from '../Assets/Header';
import axios from 'axios';
import theme from '../utils/theme';
import Icon from 'react-native-vector-icons/FontAwesome';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import PageHeader from '../components/PageHeader';


const Horoscope = ({navigation}) => {
  const [data, setData] = useState();
  const zodiacSigns = [
    {number: 1, sign: 'Aries', icon: 'zodiac-aries', hindiName: 'मेष'},
    {number: 2, sign: 'Taurus', icon: 'zodiac-taurus', hindiName: 'वृषभ'},
    {number: 3, sign: 'Gemini', icon: 'zodiac-gemini', hindiName: 'मिथुन'},
    {number: 4, sign: 'Cancer', icon: 'zodiac-cancer', hindiName: 'कर्क'},
    {number: 5, sign: 'Leo', icon: 'zodiac-leo', hindiName: 'सिंह'},
    {number: 6, sign: 'Virgo', icon: 'zodiac-virgo', hindiName: 'कन्या'},
    {number: 7, sign: 'Libra', icon: 'zodiac-libra', hindiName: 'तुला'},
    {number: 8, sign: 'Scorpio', icon: 'zodiac-scorpio', hindiName: 'वृश्चिक'},
    {number: 9, sign: 'Sagittarius', icon: 'zodiac-sagittarius', hindiName: 'धनु'},
    {number: 10, sign: 'Capricorn', icon: 'zodiac-capricorn', hindiName: 'मकर'},
    {number: 11, sign: 'Aquarius', icon: 'water', hindiName: 'कुंभ'},
    {number: 12, sign: 'Pisces', icon: 'zodiac-pisces', hindiName: 'मीन'},
  ];
  
  const [ name,setName]=useState("Today");
  const [lang,setLang]=useState('en');
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  
  const days = [
    { day: yesterday.toString(), name: "Yesterday", hindiName: "कल" },
    { day: today.toString(), name: "Today", hindiName: "आज" },
    { day: tomorrow.toString(), name: "Tomorrow", hindiName: "कल" }
  ];
  
  const [isHindi, setIsHindi] = useState(false);  // Toggle state for Hindi

  // Function to toggle between languages
  const toggleLanguage = () => {
    setIsHindi(previousState => !previousState);
    setLang(isHindi ? 'en' : 'hi');  // Set language based on toggle
  };
  const [number, setNumber] = useState(1);
  const [date,setDate]=useState(new Date().toString());
  const [selected,setSelected]=useState('aries');
  function getCurrentDate(date) {
    const today = new Date(date);
    const day = String(today.getDate()).padStart(2, '0');
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const year = today.getFullYear();
    return `${day}/${month}/${year}`;
  }
  const fetch = async () => {
    const params = {
      zodiac: number,
      date: getCurrentDate(date),
      show_same: true,
      api_key: 'c7cd440e-d66f-5f58-ad49-851639299609',
      lang: lang,
      split: true,
      type: 'big',
    };
    try {
      const {data} = await axios.get(
        'https://api.vedicastroapi.com/v3-json/prediction/daily-sun',
        {params: params},
      );
      console.log(data);
      setData(data);
    } catch (error) {
      console.log(error);
    }
  };
  const fetch3 = async () => {
    const params = {
      zodiac: number,
      year: new Date().getFullYear(),
      show_same: true,
      api_key: 'c7cd440e-d66f-5f58-ad49-851639299609',
      lang: lang,
      split: true,
      type: 'big',
    };
    try {
      const {data} = await axios.get(
        'https://api.vedicastroapi.com/v3-json/prediction/yearly',
        {params: params},
      );
      console.log(data);
      setData(data);
    } catch (error) {
      console.log(error);
    }
  };
  

  const fetch2 = async () => {
    const params = {
      zodiac: number,
      week: date,
      show_same: true,
      api_key: 'c7cd440e-d66f-5f58-ad49-851639299609',
      lang: lang,
      split: true,
      type: 'big',
    };
    try {
      const {data} = await axios.get(
        'https://api.vedicastroapi.com/v3-json/prediction/weekly-sun',
        {params: params},
      );
      console.log(data);
      setData(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetch();
  }, []);
  useEffect(() => {
    console.log(name)
    if(date=='thisweek'||date=='nextweek'){
 fetch2()
    }

    else{
      if(name=='year'){
        fetch3()
      }
      else{
        fetch();

      }
    }
  }, [number,date,lang]);


  // const Horoscope = () => {
    const renderPhase = (phaseData, phaseName) => (
      <View style={styles.phaseContainer}>
        <Text style={styles.phaseTitle}>{phaseName.replace('_', ' ').toUpperCase()}</Text>
        <Text style={styles.period}>{phaseData.period}</Text>
        <Text style={styles.sectionHeader}>Overall Prediction</Text>
        <Text style={styles.text}>{phaseData.prediction}</Text>
        {Object.keys(phaseData).map((key) => {
          if (key !== 'period' && key !== 'prediction' && key !== 'score') {
            return (
              <View key={key} style={styles.section}>
                <Text style={styles.sectionHeader}>{key.charAt(0)?.toUpperCase() + key.slice(1)}</Text>
                <Text style={styles.text}><Text style={styles.boldText}>Score: </Text>{phaseData[key].score}</Text>
                <Text style={styles.text}>{phaseData[key].prediction}</Text>
              </View>
            );
          }
        })}
      </View>
    )
    const images = [
      // require('../Images/rashi/0.jpg'),
      require('../Images/rashi/1.jpg'),
      require('../Images/rashi/2.jpg'),
      require('../Images/rashi/3.jpg'),
      require('../Images/rashi/4.jpg'),
      require('../Images/rashi/5.jpg'),
      require('../Images/rashi/6.jpg'),
      require('../Images/rashi/7.jpg'),
      require('../Images/rashi/8.jpg'),
      require('../Images/rashi/9.jpg'),
      require('../Images/rashi/10.jpg'),
      require('../Images/rashi/11.jpg'),
      require('../Images/rashi/12.jpg'),
    ];
    const lightColors = ['#E6F7FF', '#FCE8E6', '#F6F6EB', '#E8F7E6', '#F9E6F7']; // Array of light colors

  return (
    data && (
      <ScrollView contentContainerStyle={[styles.container,{backgroundColor:'white'}]}>
        <View style={[globalStyles.rowflex]}>
        <PageHeader name={'Horoscope'} navigation={navigation}/>
        <View style={{flexDirection:"row",alignItems:'center'}}>
        <Text style={[globalStyles.text,{marginRight:5}]}>{'En'}</Text>
        <Switch
          onValueChange={toggleLanguage}
          value={isHindi}
        />
                <Text style={[globalStyles.text]}>{'हिं'}</Text>
      </View>
        </View>
        <ScrollView showsHorizontalScrollIndicator={false} horizontal>
          {zodiacSigns.map((item,index) => (
            <TouchableOpacity
              onPress={() => setNumber(item?.number)}
              style={{
                // backgroundColor: theme.colors.primary,
                justifyContent: 'center',
                borderColor:'rgba(0,0,0,.3)',
                borderWidth:number==item?.number?1:0,
                alignItems: 'center',
                borderRadius: 10,
                // padding: 3,
                paddingHorizontal: 5,
                marginHorizontal: 5,
                // flexDirection:"row"
              }}>
                {/* <MaterialCommunityIcons size={22} style={{backgroundColor:"black",borderRadius:20,marginRight:5,padding:1}} name={item?.icon} color="white"/> */}
                <Image style={{height:40,width:40,borderRadius:40}} source={images[index]}/>
              <Text style={[globalStyles.text2]}>{lang=='hi'?item?.hindiName:item?.sign}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <ScrollView 
  horizontal 
  showsHorizontalScrollIndicator={false} 
  contentContainerStyle={{
    justifyContent: "space-between",
    marginTop: 10,
    padding: 5,
    borderRadius: 10,
    backgroundColor: "white",
    elevation: 1,
    marginBottom: 1,
    paddingHorizontal: 10
  }}
>
  {days?.map((item) => (
    <TouchableOpacity 
      onPress={() => { setDate(item?.day); setName(item?.name); }} 
      style={{
        backgroundColor: name == item?.name ? theme.colors.primary : "white",
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
        borderWidth: 1, 
        borderColor: 'rgba(0,0,0,.3)',
        padding: 3,
        paddingHorizontal: 5,
        marginHorizontal: 5,
        flexDirection: "row"
      }}
    >
      <Text style={[globalStyles.text2, { color: name == item?.name ? "white" : "black" }]}>
        {lang == 'hi' ? item?.hindiName : item?.name}
      </Text>
    </TouchableOpacity>
  ))}

  <TouchableOpacity 
    onPress={() => { setDate('thisweek'); setName('thisweek'); }} 
    style={{
      backgroundColor: name == 'thisweek' ? theme.colors.primary : "white",
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 10,
      borderWidth: 1,
      borderColor: 'rgba(0,0,0,.3)',
      padding: 3,
      paddingHorizontal: 5,
      marginHorizontal: 5,
      flexDirection: "row"
    }}
  >
    <Text style={[globalStyles.text2, { color: name == 'thisweek' ? "white" : "black" }]}>
      {lang == 'hi' ? "इस सप्ताह" : "This Week"}
    </Text>
  </TouchableOpacity>

  <TouchableOpacity 
    onPress={() => { setDate('nextweek'); setName('nextweek'); }} 
    style={{
      backgroundColor: name == 'nextweek' ? theme.colors.primary : "white",
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 10,
      borderWidth: 1, 
      borderColor: 'rgba(0,0,0,.3)',
      padding: 3,
      paddingHorizontal: 5,
      marginHorizontal: 5,
      flexDirection: "row"
    }}
  >
    <Text style={[globalStyles.text2, { color: name == 'nextweek' ? "white" : "black" }]}>
      {lang == 'hi' ? "अगला सप्ताह" : "Next Week"}
    </Text>
  </TouchableOpacity>

  <TouchableOpacity 
    onPress={() => { setDate('2024'); setName('year'); }} 
    style={{
      backgroundColor: name == 'year' ? theme.colors.primary : "white",
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 10,
      borderWidth: 1,
      borderColor: 'rgba(0,0,0,.3)',
      padding: 3,
      paddingHorizontal: 5,
      marginHorizontal: 5,
      flexDirection: "row"
    }}
  >
    <Text style={[globalStyles.text2, { color: name == 'year' ? "white" : "black" }]}>
      {lang == 'hi' ? "इस वर्ष" : "This Year"}
    </Text>
  </TouchableOpacity>
</ScrollView>

         {date=='2024'?   
         <ScrollView style={styles.container}>
      {Object.keys(data.response).map((phase) => renderPhase(data.response[phase], phase))}
    </ScrollView>:<View>
         {/* <Text style={[styles.title, {marginTop: 10}]}>Daily Horoscope</Text> */}
        {/* <Text style={[globalStyles.text, {marginVertical: 5}]}>
          Zodiac: {data?.response?.zodiac}
        </Text> */}
        {/* <Text style={styles.sectionTitle}>Lucky Color: </Text> */}

        <View
          style={[
            // styles.colorBox,
            {borderColor: "black", borderWidth: 1,marginTop:10,backgroundColor:'rgba(255,255,0,.5)',borderRadius:5,padding:15,flexDirection:'row',alignItems:'center',justifyContent:"space-between"},
          ]}>
          <View>
          <Text style={[globalStyles.text2,]}>
            Lucky color :  {data?.response?.lucky_color?.replace("-",' ')}
          </Text>
          <Text style={[globalStyles.text2,]}>
          Lucky Number :  {data?.response?.lucky_number?.join(' , ')}

          </Text>
          </View>
          <Image source={images[number-1]} style={{height:40,width:40,borderRadius:30}}/>
        </View>
     
        {/* <Text style={styles.sectionTitle}>Bot Response:</Text> */}
        <View style={styles.botResponseContainer}>
  {data?.response?.bot_response && Object.keys(data?.response?.bot_response).map((key, index) => {
    // Pick a random color from the array
    const randomColor = lightColors[Math.floor(Math.random() * lightColors.length)];

    return (
      data?.response.bot_response[key].split_response?
      <View key={key} style={[styles.responseItem, { borderColor: 'rgba(0,0,0,.3)', elevation:1, backgroundColor: randomColor,paddingHorizontal:15,paddingVertical:15 }]}>
        <Text style={[styles.responseTitle, { letterSpacing: 3 }]}>
          {key?.toUpperCase()?.replace('_', ' ')}
        </Text>
        <Text style={styles.responseText}>
          {data?.response.bot_response[key].split_response}
        </Text>
      </View>:null
    );
  })}
</View>
         </View>}
      </ScrollView>
    )
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    paddingBottom: 100,
  },
 
  phaseContainer: {
    marginBottom: 24,
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 5
  },
  phaseTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8
  },
  period: {
    fontSize: 16,
    color: '#666',
    marginBottom: 16
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4
  },
  text: {
    fontSize: 14,
    color: '#333',
    marginBottom: 8
  },
  boldText: {
    fontWeight: 'bold'
  },
  section: {
    marginBottom: 16
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color:"black",
    opacity:.7
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 5,
    color:"black",opacity:.7
  },
  colorBox: {
    // width: 100,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
    marginBottom: 5,
  },
  colorText: {
    color: 'black',
    fontWeight: 'bold',
  },
  botResponseContainer: {
    marginTop: 10,
  },
  responseItem: {
    marginBottom: 10,
    paddingVertical: 5,
    paddingHorizontal: 5,
    elevation: 2,
    backgroundColor: 'white',
    borderRadius: 10,
    backgroundColor:"#E6E6FA"
  },
  responseTitle: {
    fontWeight: 'bold',
    // backgroundColor: theme.colors.primaryop,
    borderRadius: 10,
    padding: 5,
    // textAlign: 'center',
    color: 'black',
    marginBottom: 5,
  },
  responseText: {
    color: 'black',
    // backgroundColor:'#FFA07A'
  },
});

export default Horoscope;
