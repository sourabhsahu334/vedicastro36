import React, { useRef, useEffect } from 'react';
import { View, Animated, StyleSheet, Dimensions, Easing, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { globalStyles } from '../utils/GlobalStyles';
import theme from '../utils/theme';

const { width: screenWidth } = Dimensions.get('window');

const RunningBorderEffect = ({ width, height, price, unit,childer }) => {
  // Create an animated value to move the gradient
  const animatedValue = useRef(new Animated.Value(0)).current;

  // Animate the value in a loop
  useEffect(() => {
    Animated.loop(
      Animated.timing(animatedValue, {
        toValue: 1,
        duration: 1000, // speed of the animation (lower for faster)
        useNativeDriver: true, // Always use native driver for better performance
        easing: Easing.linear, // smooth linear animation
      })
    ).start();
  }, [animatedValue]);

  // Interpolate the animated value for the gradient position
  const translateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [-screenWidth, screenWidth], // Move the gradient across the border
  });

  return (
    <View style={styles.container}>
      <View style={[styles.innerBox, { width, height }]}>
        <Animated.View
          style={[
            styles.animatedBorder,
            {
              width: width + 8, // To cover the border movement
              height: height + 8,
              transform: [{ translateX }],
            },
          ]}
        >
          <LinearGradient
            colors={[theme.colors.primary, 'yellow', 'orange']} // Colors of the "race"
            style={styles.gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          />
        </Animated.View>
        <View style={[styles.innerContent, { width: width - 8, height: height - 8 }]}>
          {/* Your inner content goes here */}
        {price&&  <Text style={[globalStyles.text, { fontSize: 18, color: 'black' }]}>
            {unit} {price}
          </Text>}
          {childer}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginRight: 'auto',
  },
  innerBox: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    borderRadius: 10,
    overflow: 'hidden',
  },
  animatedBorder: {
    position: 'absolute',
    top: -4,
    bottom: -4,
    left: -4,
    right: -4,
    borderRadius: 14,
    zIndex: 1,
  },
  gradient: {
    width: '200%',
    height: '100%',
  },
  innerContent: {
    backgroundColor: theme.colors.Yellow,
    borderRadius: 10,
    zIndex: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default RunningBorderEffect;
