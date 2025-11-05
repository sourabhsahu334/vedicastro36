import React, { useEffect } from 'react';
import { View, Text, Alert, Linking, StyleSheet } from 'react-native';
import DeviceInfo from 'react-native-device-info';
import { http } from '../../utils/AxiosInstance';

const AppVersionChecker = () => {
  useEffect(() => {
    const checkVersion = async () => {
      try {
        // Get the current APK version (e.g., "1.0.0")
        const localVersion = DeviceInfo.getVersion();
        console.log('Local version:', localVersion);

        // Replace with your backend API URL
        const response = await http.post('/get-version');
        console.log(response?.data,localVersion)
        // Compare versions: if latestVersion is greater than localVersion, prompt update

        if (response?.data?.version > localVersion) {
          Alert.alert(
            'Update Available',
            'The new version of the app is available. Please update from the Play Store.',
            [
              { text: 'Update', onPress: () => Linking.openURL(response?.data?.url) },
              { text: 'Cancel', style: 'cancel' }
            ],
            { cancelable: false }
          );
        }
      } catch (error) {
        console.error('Error checking app version:', error);
      }
    };

    checkVersion();
  }, []);

  return (
<>
</>
  );
};

// Helper function to compare version strings (e.g., "1.0.0" vs "1.1.0")
function compareVersions(v1, v2) {
  const v1Parts = v1.split('.').map(num => parseInt(num, 10));
  const v2Parts = v2.split('.').map(num => parseInt(num, 10));
  const len = Math.max(v1Parts.length, v2Parts.length);

  for (let i = 0; i < len; i++) {
    const v1Part = v1Parts[i] || 0;
    const v2Part = v2Parts[i] || 0;
    if (v1Part > v2Part) return 1;
    if (v1Part < v2Part) return -1;
  }
  return 0;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  text: {
    fontSize: 16,
    color: '#333'
  }
});

export default AppVersionChecker;
