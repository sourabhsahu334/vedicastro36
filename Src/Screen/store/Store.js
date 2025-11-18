import { View, Text, FlatList, StyleSheet, Image, Dimensions, TouchableOpacity, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import { globalStyles } from '../../utils/GlobalStyles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import theme from '../../utils/theme';
import Header from '../../Assets/Header';
import { http } from '../utils/AxiosInstance';
import axios from 'axios';

const Stores = ({navigation,route}) => {
  const [data, setData] = useState([]);
  const [ products,setProducts]=useState()
  const [ category,setCategory]=useState();
  console.log(route?.params)
  useEffect(() => {
    const fetchData = async () => {
      try {
       const {data} = await axios.get(`https://vaidikworldastrology.com/api/activity.php?method=shopByCategory&categoryId=${route?.params?.id}`);
       console.log(data);
       setProducts(data?.product);
      } catch (error) {
        console.error('Failed to fetch data from AsyncStorage:', error);
      }
    };

    fetchData();
  }, []);


  const formatData = (data, numColumns) => {
    const numberOfFullRows = Math.floor(data.length / numColumns);
    let numberOfElementsLastRow = data.length - (numberOfFullRows * numColumns);
    while (numberOfElementsLastRow !== numColumns && numberOfElementsLastRow !== 0) {
      data.push({ key: `blank-${numberOfElementsLastRow}`, });
      numberOfElementsLastRow++;
    }
    return data;
  };

  const numColumns = 2;
  const renderItem = ({ item }) => {
    if (item.empty) {
      return <View style={[styles.item, styles.itemInvisible]} />;
    }
    return (
      <TouchableOpacity onPress={()=>navigation.navigate("ProductDetail",{data:item})} style={styles.item}>
        <Image 
          style={styles.thumbnail} 
          source={{ uri: item.img }}
        />
        <View style={styles.itemTextContainer}>
          <Text style={styles.itemName}>{item.product_name}</Text>
          <View style={styles.priceContainer}>
          <Text style={styles.offerPrice}>₹ {item.offer_price}</Text>
            <Text style={[styles.originalPrice,{marginRight:"auto",marginLeft:10}]}>{item.mrp}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Header navigation={navigation} name={'Ecommerce'} />
      <FlatList
            ListEmptyComponent={()=>(<ActivityIndicator color={'black'} style={{marginTop:10}}/>)}
      
        data={products}
        contentContainerStyle={styles.flatListContent}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        numColumns={numColumns}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    paddingHorizontal: 10,
    flex: 1,
  },
  flatListContent: {
    paddingBottom: 100,
  },
  item: {
    backgroundColor: 'white',
    borderLeftWidth: 5,
    borderLeftColor: theme.colors.primary,
    borderBottomColor:"rgba(0,0,0,.1)",
    borderBottomWidth:5,
    elevation: 2,
    margin: 8,
    flex: 1,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 10,
    // width:"45%",
    alignItems: 'center',
  },
  itemInvisible: {
    backgroundColor: 'transparent',
    borderWidth: 0,
  },
  thumbnail: {
    height: 100,
    width: "100%",
    // borderRadius: 50,
    // borderWidth: 1.5,
    // borderColor: 'rgba(0,0,0,.1)',
  },
  itemTextContainer: {
    marginTop: 15,
    alignItems: 'center',
  },
  itemName: {
    ...globalStyles.text2,
    fontSize: 15,
    textAlign: 'center',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 5,
    marginRight:"auto"
  },
  originalPrice: {
    ...globalStyles.text2,
    fontSize: 12,
    textDecorationLine: 'line-through',
    textAlign: 'center',
  },
  offerPrice: {
    ...globalStyles.text2,
    fontSize: 14,
    marginLeft: 10,
    color: theme.colors.primary,
  },
});

export default Stores;
