import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState(0); // Timer state in seconds
  const [isRunning, setIsRunning] = useState(false);

  // Start Timer
  const startTimer = async () => {
    setTimeLeft(65); // Start with 1:05 (65 seconds)
    setIsRunning(true);

    // Save the timeLeft in AsyncStorage
    await AsyncStorage.setItem('timeLeft', JSON.stringify(65));
  };

  // Save timer in AsyncStorage on every change
  useEffect(() => {
    if (timeLeft > 0) {
      AsyncStorage.setItem('timeLeft', JSON.stringify(timeLeft));
    } else {
      AsyncStorage.removeItem('timeLeft');
    }
  }, [timeLeft]);

  // Restore timer if app restarts
  useEffect(() => {
    const fetchStoredTime = async () => {
      const storedTime = await AsyncStorage.getItem('timeLeft');
      if (storedTime) {
        setTimeLeft(JSON.parse(storedTime));
        setIsRunning(true);
      }
    };
    fetchStoredTime();
  }, []);

  // Countdown Logic
  useEffect(() => {
    let timer;
    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false); // Stop the timer
    }

    return () => clearInterval(timer); // Cleanup timer
  }, [isRunning, timeLeft]);

  // Format Time to MM:SS
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.timerText}>{formatTime(timeLeft)}</Text>
      <Button title="Start Countdown" onPress={startTimer} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  timerText: {
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});

export default CountdownTimer;
