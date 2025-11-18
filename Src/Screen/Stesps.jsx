// StepBar.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const StepBar = ({ currentStep }) => {
  return (
    <View style={styles.container}>
      {/* Step 1 */}
      <View style={styles.stepContainer}>
        <View style={[styles.circle, currentStep >= 1 && styles.activeCircle]}>
          <Text style={styles.stepText}>1</Text>
        </View>
        <Text style={styles.label}>Select</Text>
      </View>

      {/* Step Connector */}
      <View style={[styles.line, currentStep >= 2 && styles.activeLine]} />

      {/* Step 2 */}
      <View style={styles.stepContainer}>
        <View style={[styles.circle, currentStep >= 2 && styles.activeCircle]}>
          <Text style={styles.stepText}>2</Text>
        </View>
        <Text style={styles.label}>Confirm</Text>
      </View>

      {/* Step Connector */}
      {/* <View style={[styles.line, currentStep >= 3 && styles.activeLine]} /> */}

      {/* Step 3 */}
      {/* <View style={styles.stepContainer}>
        <View style={[styles.circle, currentStep >= 3 && styles.activeCircle]}>
          <Text style={styles.stepText}>3</Text>
        </View>
        <Text style={styles.label}>Complete</Text>
      </View> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:"space-between"
    // marginVertical: 20,
    // width:
  },
  stepContainer: {
    alignItems: 'center',
  },
  circle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#d3d3d3', // Grey for inactive step
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeCircle: {
    backgroundColor: '#4CAF50', // Green for active step
  },
  stepText: {
    color: 'white',
    fontWeight: 'bold',
  },
  line: {
    width: "55%",
    height: 2,
    backgroundColor: '#d3d3d3', // Grey for inactive line
  },
  activeLine: {
    backgroundColor: '#4CAF50', // Green for active line
  },
  label: {
    marginTop: 5,
    fontSize: 12,
    color: '#333',
  },
});

export default StepBar;
