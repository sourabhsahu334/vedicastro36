import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const YesNoComponent = ({ label, value, onValueChange }) => {
  return (
    <View style={{ marginVertical: 10 }}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.radioButton, value === 'Yes' && styles.radioSelected]}
          onPress={() => onValueChange('Yes')}
        >
          <Text style={styles.radioText}>Yes</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.radioButton, value === 'No' && styles.radioSelected]}
          onPress={() => onValueChange('No')}
        >
          <Text style={styles.radioText}>No</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioButton: {
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 20,
    marginHorizontal: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioSelected: {
    borderColor: '#007BFF',
    backgroundColor: '#007BFF',
  },
  radioText: {
    color: '#fff',
  },
});

export default YesNoComponent;
