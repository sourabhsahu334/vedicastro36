import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { globalStyles } from '../utils/GlobalStyles';

const PanchangeMonthly = ({ lang, active }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchPanchangData = async () => {
      try {
        const today = new Date();
        const formattedDate = `${today.getDate()}/${today.getMonth() + 1}/${today.getFullYear()}`; // Format as dd/mm/yyyy
        setLoading(true);
        const response = await fetch(
          `https://api.vedicastroapi.com/v3-json/panchang/monthly-panchang?api_key=c7cd440e-d66f-5f58-ad49-851639299609&date=${formattedDate}&tz=5.5&lat=11.2&lon=77.00&time=05:20&lang=${lang}`
        );
        const json = await response.json();
        setData(json?.response || []);
        console.log(json?.response, 'monthly');
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };

    fetchPanchangData();
  }, [lang, active]);

  // Utility function to check if the value is an object
  const isObject = (value) => {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  };

  // Function to render data recursively
  const renderData = (dataObject) => {
    return Object.entries(dataObject).map(([key, value]) => (
      <View key={key} style={styles.box}>
        <Text style={[globalStyles.text]}>{key.charAt(0).toUpperCase() + key.slice(1)}:</Text>
        {isObject(value) ? (
          renderData(value) // Recursively render if it's an object
        ) : (
          <Text style={[globalStyles.text2]}>{String(value)}</Text> // Ensure value is a string
        )}
      </View>
    ));
  };

  // Render each item in FlatList
  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>{renderData(item)}</View>
  );

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator color={'black'} size={'large'} />
      ) : (
        <FlatList
          data={data}
          keyExtractor={(item, index) => index.toString()} // Ensure unique keys
          renderItem={renderItem}
          contentContainerStyle={{ padding: 15 }}
          ListEmptyComponent={<Text style={globalStyles.text}>No data available</Text>}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  itemContainer: {
    marginBottom: 20,
    padding: 10,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
  },
  box: {
    marginBottom: 10,
    padding: 10,
    backgroundColor: '#eaeaea',
    borderRadius: 5,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black',
  },
});

export default PanchangeMonthly;
