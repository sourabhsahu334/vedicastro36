import { View, Text, Image, TouchableOpacity, StyleSheet, Alert } from 'react-native'
import React from 'react'
import Family from '../Utilities/Family';
import Colours from '../Assets/Colours';
import theme from '../utils/theme';
import Header from '../Assets/Header';

const Free = ({navigation}) => {
  return (
    <View style={{backgroundColor:"white",flex:1}}>
      <Header name={"Free Kundli"}/>
<View
          style={{
            flexDirection: 'row',
            padding: 5,
            width: '100%',
            justifyContent: 'center',
            marginTop:60
          }}>
           <View>
           <TouchableOpacity
            style={styles.QuickButtonsBox2}
            onPress={() => {
            //   ChatFilter('Best in Class');
              navigation.navigate('Horoscope');
            }}>
            <Image source={require("../Assets/horo.png")} style={{height:120,width:120,borderRadius:90}}/>
          </TouchableOpacity>
          <Text style={styles.QuickButtonsText}>Daily HoroScope</Text>
           </View>
          <View>
          <TouchableOpacity
            style={styles.QuickButtonsBox2}
            onPress={() => {
              // ChatFilter('Women Only');
              // navigation.navigate('Matching');
              alert('Coming soon')
            }}>
            <Image source={require("../Assets/search.png")} style={{height:80,width:80}}/>
          </TouchableOpacity>
          <Text style={styles.QuickButtonsText}>Match Making</Text>

          </View>
           {/* <View>
           <TouchableOpacity
            style={styles.QuickButtonsBox2}
            onPress={() => navigation.navigate('Kundli')}>
            <Image source={require("../Assets/parchmen.png")} style={{height:40,width:40}}/>
          </TouchableOpacity>
          <Text style={styles.QuickButtonsText}>Free Kundli</Text>
           </View>
           <View>
           <TouchableOpacity
            style={styles.QuickButtonsBox2}
            onPress={() => {
              // ChatFilter('Best in Class');
              // navigation.navigate('Chat');
              Alert.alert('coming soon')
            }}>
            <Image source={require("../Assets/reading.png")} style={{height:80,width:80,borderRadius:50}}/>
          </TouchableOpacity>
          <Text style={styles.QuickButtonsText}>Astrology Blog</Text>

           </View> */}
        </View>
        <View
          style={{
            flexDirection: 'row',
            padding: 5,
            width: '100%',
            justifyContent: 'center',
          }}>
       
           <View>
           <TouchableOpacity
            style={styles.QuickButtonsBox2}
            onPress={() => navigation.navigate('Kundli')}>
            <Image source={require("../Assets/parchmen.png")} style={{height:80,width:80}}/>
          </TouchableOpacity>
          <Text style={styles.QuickButtonsText}>Free Kundli</Text>
           </View>
           <View>
           <TouchableOpacity
            style={styles.QuickButtonsBox2}
            onPress={() => {
              // ChatFilter('Best in Class');
              // navigation.navigate('Chat');
              Alert.alert('coming soon')
            }}>
            <Image source={require("../Assets/reading.png")} style={{height:80,width:80,borderRadius:50}}/>
          </TouchableOpacity>
          <Text style={styles.QuickButtonsText}>Astrology Blog</Text>

           </View>
        </View>
            </View>
  )
}


const styles = StyleSheet.create({
  QuickButtonsText: {
    textAlign: 'center',
    fontSize: 14,
    fontFamily: Family.Regular,
    color: "black",
    // width:70,
    // marginTop: 15,
  }, QuickButtonsBox: {
    width:120,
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
  QuickButtonsBox2: {
    width:150,
    height:180,

    marginVertical: 10,
    justifyContent:"center",
    // borderWidth: 1,
    // borderColor: Colours.GrayColor,
    marginHorizontal: '1.5%',
    // paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: theme.colors.primary,
    elevation:2,
    // paddingHorizontal:15,
    marginHorizontal:6,
    // justifyContent:"space-between"
  },
})
export default Free