import { View, Text, Alert, TouchableOpacity, FlatList, Image } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import { globalStyles } from '../utils/GlobalStyles'
import { http } from '../utils/AxiosInstance'
import { UserAuthContext } from '../context/UserAuthContext'
import Colours from '../Assets/Colours'
import Family from '../Utilities/Family'

const Following = ({navigation}) => {
  const {User, Balance} = useContext(UserAuthContext);
  const [Data,setData]=useState()

  useEffect(()=>{
    const fetch =async()=>{
      try {
        const {data} = await http.get('/',{params:{method:"myFollowing",userId:User}});
        console.log(data);
        setData(data?.response)
      } catch (error) {
        console.log(error)
      }
    }
    fetch()
  },[]);


  const AstrologerList = ({item}) => {
    return (
      <TouchableOpacity
        onPress={() => {
          navigation.navigate('Profile', {
            AstrologerId: item?.astrologerId,
          });
        }}
        style={{
          backgroundColor: 'white',
          marginVertical: 5,
          alignItems: 'center',
          borderColor: '#DDDCDC',
          borderWidth: 1,
          marginHorizontal: 5,
          borderRadius: 10,
          paddingHorizontal: 15,
          flexDirection: 'row',
          paddingVertical: 5,
        }}>
        <View>
          <Image
            source={{uri: item?.photo}}
            style={{
              width: 50,
              height: 50,
              borderRadius: 50,
              resizeMode: 'cover',
              margin: 10,
              marginHorizontal: 5,
            }}
          />
         
        </View>
        <View style={{marginLeft: 12}}>
          <View style={{flexDirection: 'row'}}>
            <Text
              style={{
                fontSize: 15,
                marginRight: 5,
                color: Colours.TextDarkColour,
                fontFamily: Family.SemiBold,
              }}>
              {item?.profileName?.charAt(0)?.toUpperCase() +
                item?.profileName?.slice(1)}
            </Text>
            {/* <Verif name="verified" size={20} color="green" /> */}
          </View>
          {/* <Text
            style={{
              width: 205,
              fontSize: 12,
              color: Colours.TextGrayColour,
              fontFamily: Family.Medium,
            }}>
            {item?.expertise}
          </Text>
          <Text
            style={{
              width: 205,
              fontSize: 12,
              color: Colours.TextGrayColour,
              fontFamily: Family.Medium,
            }}>
            {item?.language}
          </Text> */}

        </View>
        
      </TouchableOpacity>
    );
  };



  return (
    <View style={[globalStyles.container2]}>
       <FlatList keyExtractor={(_,index)=>index.toString()} data={Data}
          renderItem={AstrologerList} />
    </View>
  )
}

export default Following