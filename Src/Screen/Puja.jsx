import { View, Text, TouchableOpacity, Image, FlatList, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import { http } from '../utils/AxiosInstance'
import { globalStyles } from '../utils/GlobalStyles'
import theme from '../utils/theme'
import { navigate } from '../../App'
// import Header from '../../Assets/Header'
import { useNavigation } from '@react-navigation/native'
import Header from '../Assets/Header'
import BottomNav from '../components/BottomNav'

const Puja = () => {
    const [ data,setDAta]=useState()
    const fetch = async()=>{
        try {
            const {data} = await http.get("/",{params:{
                method:"cityList"
            }})
            console.log(data)
            setDAta(data?.myOrder)
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(()=>{
 fetch()
    },[]);

    const navigation = useNavigation();
    
  return (
   <View style={{flex:1,backgroundColor:'white'}}>
          <Header navigation={navigation} name={'Select City'} />

        <View style={[globalStyles.container3]}>
     <FlatList
      ListEmptyComponent={()=>(<ActivityIndicator color={'black'} style={{marginTop:10}}/>)}
       data={data}
     numColumns={2}
     renderItem={({item})=>(
        <TouchableOpacity onPress={()=>navigate("PujaCate",{cityId:item?.cityId})} style={{width:"50%",justifyContent:"center",alignItems:"center",paddingVertical:15,backgroundColor:theme.colors.primaryOpacity,elevation:1,margin:2}}>
        <Image style={{height:120,width:120,borderRadius:100,overflow:"hidden",borderWidth:1.5,borderColor:"white"}} resizeMode='contain' source={{uri:item?.icon}}/>
        <Text style={[globalStyles.text]}>{item?.name}</Text>
    </TouchableOpacity>    
 )}/>
    </View>
    <BottomNav/>
   </View>
  )
}

export default Puja