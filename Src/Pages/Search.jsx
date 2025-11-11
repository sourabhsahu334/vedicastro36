import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';  // For back, home, profile
import FontAwesome from 'react-native-vector-icons/FontAwesome'; // For line-chart
import Feather from 'react-native-vector-icons/Feather'; // For search, bookmark, user

const AppSearchScreen = ({navigation}) => {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} >
          <Icon name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
      </View>   

      {/* Search Bar */}
      <View style={styles.searchBar}>
        <TextInput
          style={styles.searchInput}
          placeholder="Find topics, authors, and more"
          placeholderTextColor="#888"
        />
      </View>

      {/* Center Content */}
      <View style={styles.centerContent}>
        <Feather name="search" size={32} color="black" style={{ marginBottom: 12 }} />
        <Text style={styles.title}>Start your search</Text>
        <Text style={styles.subtitle}>
          Search for topics like "tariffs," your favorite authors, companies, or even a more specific query like "dollar’s role as a reserve currency."
        </Text>
      </View>


    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingTop: 18,
  },
  time: {
    marginLeft: 'auto',
    fontSize: 16,
    color: '#000',
  },
  searchBar: {
    marginHorizontal: 16,
    marginTop: 12,
    backgroundColor: '#eee',
    borderRadius: 10,
  },
  searchInput: {
    padding: 12,
    fontSize: 16,
    color: '#000',
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 8 },
  subtitle: {
    fontSize: 15,
    color: '#444',
    textAlign: 'center',
    marginHorizontal: 32,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: '#eee',
    paddingVertical: 8,
    backgroundColor: '#fff',
  },
  navItem: { alignItems: 'center', flex: 1 },
  navLabel: { fontSize: 13, color: '#222', marginTop: 2 },
});

export default AppSearchScreen;
