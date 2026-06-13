import React, {useEffect, useState, useContext} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Image,
  TouchableOpacity,
  ScrollView,
  FlatList,
  ActivityIndicator,
  BackHandler,
  Modal,
  ImageBackground,
  Alert,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Feather from 'react-native-vector-icons/dist/Feather';
import Filter from 'react-native-vector-icons/dist/MaterialCommunityIcons';

import PhonePePaymentSDK from 'react-native-phonepe-pg' 
import { encode } from 'base-64';


import Colours from '../Assets/Colours';
import Icon from 'react-native-vector-icons/dist/FontAwesome';
import FontAwesome5 from 'react-native-vector-icons/dist/FontAwesome5';
import Translate from 'react-native-vector-icons/dist/MaterialIcons';
import ChartIcon from 'react-native-vector-icons/dist/MaterialCommunityIcons';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import Swiper from 'react-native-swiper';
import Phone from 'react-native-vector-icons/dist/MaterialIcons';
import Chat from 'react-native-vector-icons/dist/Ionicons';
import GLOBAL from '../Utilities/Global';
import Family from '../Utilities/Family';
import Header from '../Assets/Header';
import {UserAuthContext} from '../context/UserAuthContext';
import {SliderBox} from 'react-native-image-slider-box';
import {globalStyles} from '../utils/GlobalStyles';
import theme from '../utils/theme';
import SearchBox from '../components/Search';
import {CustomButton} from '../components/CustomButton';
import HorizontalPhotoScrollView2 from '../components/Carosoul';
import { SHA256 } from 'crypto-js';
import WebView from 'react-native-webview';
import ChatScreen from './ChatScreen';
import Homechatastrologer from './Homepagechat';
import { http } from '../utils/AxiosInstance';
import axios from 'axios';
import { navigate } from '../../App';
import { RenderIcon } from './RenderIcon';
import { startpay } from './Phonepe';
import BottomNav from '../components/BottomNav';


export default function Home({navigation}) {
  const [LiveAstrologerData, setLiveAstrologerData] = useState([]);
  const [isLoading, SetLoading] = useState(false);
  const [slider, setslider] = useState([]);
  const [KnowledgeBoxData, setKnowledgeBoxData] = useState([]);
  const [SelectedIndex, setSelectedIndex] = useState(0);

  const [TestimonialData, setTestimonialData] = useState([]);
  const {ChatFilter, getAstrolgerdata} = useContext(UserAuthContext);
  const [ money,setMoney ]=useState();



  const Navigation = useNavigation();
  const [Filtermodal, setFiltermol] = useState(false);

  const [radioButtons, setRadioButtons] = useState([
    {
      id: '1',
      label: 'Low to High (Price)',
      value: 'LTH',
    },
    {
      id: '1',
      label: 'High to Low (Price)',
      value: 'HTL',
    },
    {
      id: '1',
      label: 'Sort By Rating ',
      value: 'Rating',
    },
    {
      id: '1',
      label: 'Sort By Experience ',
      value: 'Experience',
    },
  ]);
  // useEffect(() => {
  //   const unsuscribe = Navigation.addListener('beforeRemove', e => {
  //     e.preventDefault();
  //     BackHandler.exitApp();
  //   });
  //   return unsuscribe;
  // }, [Navigation]);

  const getAstrolger = async value => {
    try {
      
      let result = await axios.get('https://vaidikworldastrology.com/api/activity.php',{params:{method:"homeScreen",userId:value},});
    result = result?.data
    setLiveAstrologerData(result.astrologer?.response);
    setMoney(result?.wallet);
    setslider(result.slider, 'sss');
    setKnowledgeBoxData(result.blog);
    setTestimonialData(result.testimonial);
    SetLoading(false);
    if (result.ongoing == null) {
    } else {
      OngoingChatNavigate(
        result.ongoing.roomId,
        result.ongoing.astrologerId,
        result.ongoing.userId,
      );
    }
    // getAstrolgerdata();
    try {
          await axios.get('https://nodesocket.indutechit.com')
    } catch (error) {
    console.log(error)      
    }
    } catch (error) {
      // console.log('home e',error)
      setLiveAstrologerData([
        {
          "astrologerId": "4",
          "photo": "https://astrowisdom.in/images/astrologer/IMG_20221126_012046_8771681118961jpg.jpg",
          "profileName": "ashutosh",
          "rate": "10"
        },
        {
          "astrologerId": "5",
          "photo": "https://astrowisdom.in/images/astrologer/IMG-20230410-WA00091681125829jpg.jpg",
          "profileName": "alokmishra",
          "rate": "10"
        }
      ])
    }  };
  const focus = useIsFocused()

  useEffect(()=>{
  if (Platform.OS === 'android') {
      const apiLevel = Platform.Version;

      const versionMap = {
        34: 'Android 14 (Upside Down Cake)',
        33: 'Android 13 (Tiramisu)',
        32: 'Android 12L',
        31: 'Android 12',
        30: 'Android 11',
        29: 'Android 10',
        28: 'Android 9 (Pie)',
        27: 'Android 8.1 (Oreo)',
        26: 'Android 8.0 (Oreo)',
      };

      const androidName = versionMap[apiLevel] || `API ${apiLevel}`;

      // Alert.alert('Android Version', `${androidName}`)
       } },[])


  useEffect(() => {
    const fetch = async()=>{
      SetLoading(true);
      AsyncStorage.getItem('UserID').then(value => {
        getAstrolger(value);
      });
    }
    fetch()
  }, [focus]);

  const OngoingChatNavigate = (RoomId, AstrologerId, userId) => {
    navigation.navigate('Chats', {
      RoomId,
      AstrologerId,
      userId,
    });
  };

  const KnowledgeBox = ({item}) => (
    <TouchableOpacity
      onPress={() => navigation.navigate('Blog', {blogId: item?.blogId})}
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        borderColor: '#DDDCDC',
        borderWidth: 1,
        marginHorizontal: 5,
        width: 250,
        borderRadius: 10,
      }}>
      <Image
        source={{uri: item?.img}}
        style={{
          width: 250,
          height: 150,
          marginBottom: 7,
          resizeMode: 'cover',
          borderTopRightRadius: 10,
          borderTopLeftRadius: 10,
        }}
      />
      <Text
        style={{
          textAlign: 'justify',
          color: 'black',
          fontFamily: Family.Regular,
          fontSize: 11,
          paddingHorizontal: 5,
        }}>
        {item?.title}
      </Text>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-around',
          width: '90%',
          paddingVertical: 10,
        }}>
        <Text
          style={{
            fontSize: 10,
            color: Colours.TextGrayColour,
            fontFamily: Family.Light,
          }}>
          by {item?.postBy}
        </Text>
        <Icon
          name="eye"
          size={15}
          color="black"
          style={{marginLeft: 'auto', marginRight: 10}}
        />
        <Text
          style={{
            fontSize: 10,
            color: Colours.TextGrayColour,
            fontFamily: Family.Light,
          }}>
          {item?.view}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const LiveAstrologer = ({item}) => (
    <TouchableOpacity
      onPress={() => {
        navigation.navigate('Profile', {AstrologerId: item?.astrologerId});
      }}
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        borderColor: '#DDDCDC',
        borderWidth: 1,
        marginHorizontal: 5,
        borderRadius: 10,
        paddingVertical: 10,
        width: 140,
      }}>
      <Image
        source={{uri: item?.photo}}
        style={{margin: 7, height: 65, width: 65, borderRadius: 50}}
      />
      <Text
        numberOfLines={1}
        style={{
          textAlign: 'center',
          color: 'black',
          fontSize: 13,
          fontFamily: Family.Regular,
        }}>
        {item?.profileName?.charAt(0)?.toUpperCase() + item?.profileName?.slice(1)}
      </Text>
      <Text
        style={{
          textAlign: 'center',
          fontSize: 10,
          color: 'black',
          fontFamily: Family.Regular,
        }}>
        ₹ {item?.rate}/min
      </Text>
      <TouchableOpacity
        style={{
          borderColor: '#25B023',
          borderWidth: 1,
          borderRadius: 15,
          paddingHorizontal: 10,
          marginTop: 5,
        }}>
        <Text
          style={{
            fontSize: 10,
            color: '#25B023',
            padding: 5,
            fontFamily: Family.Medium,
          }}>
          Connect
        </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  //-----------------------------------------------

  return (
    <View style={styles.container}>
      {/* <ActivityIndicator
        size={'large'}
        color={theme.colors.primary}
        animating={isLoading}
        style={{
          position: 'absolute',
          alignSelf: 'center',
          top: '50%',
          zIndex: 1,
        }}
      /> */}
      {false ? <View style={{height: '100%', width: '100%'}}></View> : null}
      <Header navigation={navigation}  money={money}/>
      <View
        style={{
          width: '100%',
          height: 50,
          backgroundColor: "white",
        
          justifyContent: 'center',
          alignItems: 'center',
          // borderBottomLeftRadius: 20,
          // borderBottomRightRadius: 20,
          elevation:3,
          paddingBottom:15
        }}>
        <View style={[globalStyles.rowflex,{marginTop:-2,backgroundColor:"white",justifyContent:"space-evenly",paddingLeft:10}]}>
        <TouchableOpacity
          onPressIn={() => navigation.navigate('SearchAstrologer')}
          style={{}}>
        <SearchBox width={'98%'} />

        </TouchableOpacity>
        {/* <TouchableOpacity
          onPress={() => setFiltermol(true)}
          style={{ marginRight: 10}}>
          <Filter name="filter-plus-outline" size={25} color="black" />
        </TouchableOpacity> */}
        </View>

      </View>
      <ScrollView contentContainerStyle={{paddingHorizontal:5}} showsVerticalScrollIndicator={false}>
       <View style={{paddingHorizontal:10,borderRadius:10,marginTop:10}}>
       <HorizontalPhotoScrollView2 slider={slider?.length>0?slider:["https://www.astroreikidehradun.com/images/new/5896049f8998ad09e42f7d36.jpg"]} />
       </View>
       
        {/* <View style={{width:"90%",height:180,marginRight:"auto",marginLeft:'auto',marginVertical:10}}> */}
          {/* <SliderBox
            images={slider}
            sliderBoxHeight={180}
            
            // width={"90%"}
            onCurrentImagePressed={index =>
              console.warn(`image ${index} pressed`)
            }
          />
        </View> */}
          {/* <View
          style={{
            flexDirection: 'row',
            padding: 5,
            width: '100%',
            justifyContent: 'center',
          }}>
          <TouchableOpacity
            style={styles.QuickButtonsBox}
            onPress={() => {
              ChatFilter('Best in Class');
              navigation.navigate('Chat');
            }}>
            <ChartIcon name="bag-checked" size={40} color={theme.colors.primary}/>
            <Text style={styles.QuickButtonsText}>Best in Class</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.QuickButtonsBox}
            onPress={() => {
              ChatFilter('Women Only');
              navigation.navigate('Chat');
            }}>
            <ChartIcon name="face-woman-outline" size={40} color={theme.colors.primary}/>
            <Text style={styles.QuickButtonsText}>Women Only</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.QuickButtonsBox}
            onPress={() => navigation.navigate('Kundli')}>
            <ChartIcon name="chart-box-outline" size={40} color={theme.colors.primary}/>
            <Text style={styles.QuickButtonsText}>Free Kundli</Text>
          </TouchableOpacity>
        </View>

        <View
          style={{
            flexDirection: 'row',
            padding: 5,
            width: '100%',
            justifyContent: 'center',
          }}>
          <TouchableOpacity
            style={styles.QuickButtonsBox}
            onPress={() => {
              ChatFilter('love');
              navigation.navigate('Chat');
            }}>
            <ChartIcon
              name="heart-multiple-outline"
              size={40}
              color={theme.colors.primary}
            />
            <Text style={styles.QuickButtonsText}>
              Love & {'\n'}Relationships
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.QuickButtonsBox}
            onPress={() => {
              ChatFilter('Career');
              navigation.navigate('Chat');
            }}>
            <ChartIcon
              name="book-education-outline"
              size={40}
              color={theme.colors.primary}
            />
            <Text style={styles.QuickButtonsText}>Career</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.QuickButtonsBox}
            onPress={() => {
              ChatFilter('Money');
              navigation.navigate('Chat');
            }}>
            <Icon name="rupee" size={40} color={theme.colors.primary}/>
            <Text style={styles.QuickButtonsText}>Wealth</Text>
          </TouchableOpacity>
        </View> */}
<View
  style={{
    flexDirection: 'row',
    flexWrap: 'wrap',
    // padding: 5,
    
    width: '100%',
    justifyContent: 'center',
    paddingBottom: 0,
  }}>
  
  {/* Today's Horoscope */}
  <TouchableOpacity
    style={[styles.QuickButtonsBox3, { backgroundColor: '#FFFACD' }]} // LemonChiffon (Soft Yellow)
    onPress={() => navigate('Horoscope')}>
    <View style={styles.iconbox}>
      <RenderIcon iconfrom={"FontAwesome6"} iconName={"scroll-torah"} iconSize={23} iconColor="#555"/>
    </View>
    <Text style={[styles.QuickButtonsText, { color: '#555' }]}>Today's Horoscope</Text>
  </TouchableOpacity>

  {/* Janam Kundali */}
  <TouchableOpacity
    style={[styles.QuickButtonsBox3, { backgroundColor: '#FFEBE9' }]} // Misty Rose (Soft Pink)
    onPress={() => navigation.navigate('Kundli')}>
    <View style={styles.iconbox}>
      <RenderIcon iconfrom={"FontAwesome6"} iconName={"calendar"} iconSize={28} iconColor="#555"/>
    </View>
    <Text style={[styles.QuickButtonsText, { color: '#555' }]}>Janam Kundali</Text>
  </TouchableOpacity>

  {/* Kundali Match */}
  <TouchableOpacity
    style={[styles.QuickButtonsBox3, { backgroundColor: '#E0FFFF' }]} // Light Cyan (Very Light Blue)
    onPress={() => navigate('Match Making')}>
    <View style={[styles.iconbox]}>
      <ChartIcon name="chart-box-outline" size={30} color="#555"/>
    </View>
    <Text style={[styles.QuickButtonsText, { color: '#555' }]}>Kundali Match</Text>
  </TouchableOpacity>

  {/* Today's Panchang */}
  <TouchableOpacity
    style={[styles.QuickButtonsBox3, { backgroundColor: '#F0FFF0' }]} // Honeydew (Very Light Green)
    onPress={() => navigate('Panchang')}>
    <View style={styles.iconbox}>
      <RenderIcon iconfrom={"FontAwesome6"} iconName={"scroll-torah"} iconSize={23} iconColor="#555"/>
    </View>
    <Text style={[styles.QuickButtonsText, { color: '#555' }]}>Today's Panchang</Text>
  </TouchableOpacity>

</View>



        <Text style={[globalStyles.text, {marginTop: 20,marginBottom:5, marginLeft: 10}]}>
          Our Top Astrologer
        </Text>
        <Homechatastrologer astrologers={LiveAstrologerData}/>
        <View
          style={{
            flexDirection: 'row',
            padding: 5,
            width: '100%',
            justifyContent: 'center',
          }}>


        </View>

        <View>
          {/* <View style={styles.BoxBackground}>
            <View style={{flexDirection: 'row'}}>
              <Text style={styles.CategoryHeading}>Live Astrologer</Text>
              <TouchableOpacity
                style={styles.VieMoreButton}
                onPress={() => navigation.navigate('Chat')}>
                <Text style={styles.VieMoreText}>View All</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.HorizontalScroll}>
              <FlatList
                data={LiveAstrologerData}
                renderItem={LiveAstrologer}
                horizontal={true}
                showsHorizontalScrollIndicator={false}
                keyExtractor={item => item?.astrologerId}
              />
            </View>
          </View> */}
          {/* <View style={styles.BoxBackground}>
            <Text style={styles.CategoryHeading}>Knowledge Box</Text>
            <View style={styles.HorizontalScroll}>
              <FlatList
                data={KnowledgeBoxData}
                renderItem={KnowledgeBox}
                horizontal={true}
                showsHorizontalScrollIndicator={false}
              />
            </View>
          </View>
          <View style={styles.BoxBackground}>
            <Text style={styles.CategoryHeading}>Clients Testimonial</Text>

            <View style={styles.TestimonialsBox}>
              <Swiper autoplayTimeout={1000} autoplay={true}>
                {TestimonialData.map(item => (
                  <View style={styles.TestimonialDataBox}>
                    <Image
                      source={{uri: item?.img}}
                      style={{width: 60, height: 60, borderRadius: 30}}
                    />
                    <View style={{marginLeft: 20}}>
                      <Text style={{color: 'black'}}>
                        {item?.name.slice(0, 20)}
                      </Text>
                      <Text style={{color: Colours.TextGrayColour}}>
                        {item?.content.slice(0, 50)}
                      </Text>
                    </View>
                  </View>
                ))}
              </Swiper>
            </View>
          </View> */}
        </View>
       
       {/* <TouchableOpacity onPress={()=>navigation.navigate("Youtube",)} style={{justifyContent:"center",marginBottom:70, elevation:2,backgroundColor:'white',marginTop:10,alignItems:"center",height:35,width:'90%',borderRadius:10,marginLeft:'auto',marginRight:'auto',flexDirection:"row"}}>
       <Icon name="youtube" color="red" size={20}/>
       <Text style={[globalStyles.text]}></Text>
       </TouchableOpacity> */}
       <View style={{height:10,width:"100%",paddingHorizontal:5,marginVertical:10,overflow:'hidden',marginBottom:100}}>
                {/* <Text style={{fontSize:18,fontWeight:"bold",marginLeft:10,color:"white"}}>{item?.title}</Text>      */}
        {/* <WebView
            source={{ uri:"https://www.youtube.com/embed/a-so3y64mRg" }}
            allowsFullscreenVideo={true}
            javaScriptEnabled={true}
            domStorageEnabled={true}
          /> */}
                 </View>
        {/* <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            paddingHorizontal: 20,
            marginTop: 6,
            backgroundColor: '#fff',
            paddingTop: 25,
            paddingBottom: 50,
          }}>
          <View>
            <Image
              source={require('../Images/shield.png')}
              style={{width: '100%', height: 50, resizeMode: 'contain'}}
            />
            <Text
              style={{
                fontSize: 12,
                fontFamily: Family.Light,
                color: Colours.TextDarkColour,
                marginVertical: 5,
                textAlign: 'center',
              }}>
              Private &{'\n'}Confidential
            </Text>
          </View>
          <View>
            <Image
              source={require('../Images/verifies.png')}
              style={{width: '100%', height: 50, resizeMode: 'contain'}}
            />
            <Text
              style={{
                fontSize: 12,
                fontFamily: Family.Light,
                color: Colours.TextDarkColour,
                marginVertical: 5,
                textAlign: 'center',
              }}>
              Verified {'\n'}Astrologer
            </Text>
          </View>
          <View>
            <Image
              source={require('../Images/debit-card.png')}
              style={{width: '100%', height: 50, resizeMode: 'contain'}}
            />
            <Text
              style={{
                fontSize: 12,
                fontFamily: Family.Light,
                color: Colours.TextDarkColour,
                marginVertical: 5,
                textAlign: 'center',
              }}>
              Secure {'\n'} Payments
            </Text>
          </View>
        </View> */}
      </ScrollView>
      {/* <View
        style={{
          width: '100%',
          flexDirection: 'row',
          alignSelf: 'center',
          justifyContent: 'space-around',
          position: 'absolute',
          bottom: 20,
        }}>
        <TouchableOpacity
          style={styles.BottomButton}
          // onPress={() => navigation.navigate('Chat')}
          // onPress={()=>startpay()}
          >
          <Chat name="chatbubbles" size={18} color={'white'} />
          <Text style={styles.BottomButtonText}>Chat With Astrologer</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.BottomButton}
          onPress={() => navigation.navigate('Call')}>
          <Phone name="phone" size={18} color={'white'} />
          <Text style={styles.BottomButtonText}>Call With Astrologer</Text>
        </TouchableOpacity>
      </View> */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={Filtermodal}
        onRequestClose={() => {
          setmodal(!Filtermodal);
        }}
        style={{flexDirection: 'column', justifyContent: 'flex-end'}}>
        <View
          style={{
            marginTop: 'auto',
            backgroundColor: '#fff',
            paddingHorizontal: 20,
            paddingVertical: 20,
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
          }}>
          <TouchableOpacity
            onPress={() => {
              setFiltermol(false);
            }}
            style={{marginLeft: 'auto', marginTop: -10}}>
            <Feather name="x-circle" size={20} color={'gray'} />
          </TouchableOpacity>
          {radioButtons.map((item, index) => (
            <View
              style={{
                flexDirection: 'row',
                margin: 10,
                justifyContent: 'space-between',
              }}>
              <Text style={{marginLeft: 10, color: Colours.black}}>
                {item?.label}
              </Text>
              <TouchableOpacity
                style={{
                  height: 24,
                  width: 24,
                  borderRadius: 12,
                  borderWidth: 1,
                  borderColor: '#000',
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
                onPress={() => {
                  // sortingData(index);
                  setSelectedIndex(index)
                }}>
                {SelectedIndex == index ? (
                  <View
                    style={{
                      height: 16,
                      width: 16,
                      borderRadius: 8,
                      backgroundColor: 'black',
                    }}></View>
                ) : null}
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </Modal>
      <BottomNav/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  VieMoreButton: {
    alignSelf: 'center',
    marginLeft: 'auto',
    marginRight: 10,
  },
  VieMoreText: {
    color: Colours.TextGrayColour,
    fontSize: 12,
    fontFamily: Family.Medium,
  },
  header: {
    paddingVertical: 15,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    flexDirection: 'row',
  },
  headerText: {
    fontSize: 14,
    color: 'white',
    marginLeft: 15,
    fontFamily: Family.Medium,
  },
  headerIcons: {
    marginRight: 12,
  },
  headerWallet: {
    marginLeft: 'auto',
    backgroundColor: 'white',
    paddingHorizontal: 10,
    alignItems: 'center',
    borderRadius: 10,
    marginRight: 13,
  },
  searchBar: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 30,
    width: '90%',
    alignSelf: 'center',
    alignItems: 'center',
    paddingHorizontal: 10,
    marginVertical: 5,
    borderColor: Colours.GrayColor,
    borderWidth: 1,
  },
  searchInput: {
    paddingHorizontal: 10,
    fontFamily: Family.Medium,
    fontSize: 12,
    flex: 1,
  },
  image: {
    width: '100%',
    height: 170,
  },
  QuickButtonsBox: {
    // width:120,
    marginVertical: 10,
    // borderWidth: 1,
    // borderColor: Colours.GrayColor,
    marginHorizontal: '1.5%',
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 15,
    backgroundColor: Colours.light,
    elevation:2,
    paddingHorizontal:15,marginHorizontal:6,
    justifyContent:"space-between"
  },
  QuickButtonsBox3: {
    width:"46.5%",
    // marginVertical: 5,
    height:105,
    // borderWidth: 1,
    // borderColor: Colours.GrayColor,
    marginHorizontal:4,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 15,
    backgroundColor: Colours.light,
    // elevation:1,
    paddingHorizontal:15,
    // marginHorizontal:6,
    marginTop:5,
    justifyContent:"space-between"
  },
  iconbox:{height:50,width:50,borderRadius:60,backgroundColor:'white',elevation:2,justifyContent:"center",alignItems:"center"},

  QuickButtonsText: {
    textAlign: 'center',
    fontSize: 15,
    fontFamily: Family.Regular,
    color: Colours.TextDarkColour,
    // marginTop: 15,
  },
  CategoryHeading: {
    fontFamily: Family.Medium,
    margin: 10,
    color: theme.colors.primary,
    fontSize: 14,
  },
  HorizontalScroll: {
    flexDirection: 'row',
    paddingHorizontal: 7,
  },
  BoxBackground: {
    backgroundColor: 'white',
    marginVertical: 4,
    paddingBottom: 15,
  },
  TestimonialsBox: {
    height: 120,
    width: 350,
    alignSelf: 'center',
  },
  slide1: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#9DD6EB',
  },
  slide2: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#97CAE5',
  },
  slide3: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#92BBD9',
  },
  text: {
    color: '#fff',
    fontSize: 30,
    fontWeight: 'bold',
  },
  TestimonialDataBox: {
    width: '90%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  BottomButton: {
    backgroundColor: theme.colors.buttonBG,
    borderRadius: 10,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    // width: '45%',
  },
  BottomButtonText: {
    color: 'white',
    fontSize: 12,
    marginLeft: 10,
    fontFamily: Family.Medium,
  },
});
