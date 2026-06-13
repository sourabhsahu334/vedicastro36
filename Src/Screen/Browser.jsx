import React, { useState, useEffect } from 'react';
import {
  View,
  ActivityIndicator,
  StyleSheet,
  Dimensions,
  Text,
  TouchableOpacity,
  Image,
} from 'react-native';
import { WebView } from 'react-native-webview';
import AsyncStorage from '@react-native-async-storage/async-storage';
import PageHeader from '../components/PageHeader';
import globalStyles from '../utils/GlobalStyles';
import { RenderIcon } from './RenderIcon';
import PageHeader2 from '../components/Header2';
// import Back

const { width } = Dimensions.get('window');
const HEADER_HEIGHT = 60;

const BrowserPage = ({ route, navigation, url2 }) => {
  const [url, setUrl] = useState(null);
  const [loading, setLoading] = useState(true);  // Controls our 5‑second spinner overlay
  const [userData, setUserData] = useState(null);

  // Build the URL once on mount or when route?.params change
  useEffect(() => {
    const prepareUrl = async () => {
      try {
        const userJson = await AsyncStorage.getItem('user');
        const user = userJson ? JSON.parse(userJson) : null;

        const mobile = user?.admin_detail?.user_mobile;
        const roleId = user?.admin_detail?.role_id;
        let builtUrl;



        // override if explicit URL passed
        if (route?.params?.url) {
          builtUrl = route?.params.url;
        }
        if (url2) {
          builtUrl = url2
        }

        setUrl(builtUrl);
      } catch (e) {
        console.warn('Failed to build URL:', e);
      }
    };
    console.log(route?.params)
    prepareUrl();
  }, [route?.params, url2]);

  // Fetch userData once on mount
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const json = await AsyncStorage.getItem('user');
        setUserData(json ? JSON.parse(json) : null);
      } catch (e) {
        console.error('Failed to fetch user data:', e);
      }
    };
    fetchUserData();
  }, []);

  useEffect(() => {
    return () => {
      setUrl(null);  // clear URL when leaving
    };
  }, []);


  // Hide the top‑center spinner after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <PageHeader2 name={"Invoice"} navigation={navigation} />

      {url ? (
        <WebView
          key={url} // 👈 resets WebView when URL changes
          source={{ uri: url }}
          style={styles.webview}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          cacheEnabled={false}
          incognito={true}
          onLoadStart={() => setLoading(true)}
          onLoadEnd={() => setLoading(false)}
        // disable caching
        // incognito={true}   
        />
      ) : (
        <View style={styles.webview}>
          <Text style={styles.errorText}>Unable to load page.</Text>
        </View>
      )}

      {/* 
        Absolute, top‑center loader that disappears after 5 seconds 
      */}
      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="black" />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },

  webview: { flex: 1 },

  errorText: {
    textAlign: 'center',
    marginTop: 20,
    color: 'black',
  },

  loadingOverlay: {
    position: 'absolute',
    top: 5,  // 10px below the header
    left: 25,
    // right: 0,
    alignItems: 'center',
    zIndex: 1000,
  },
});

export default BrowserPage;
