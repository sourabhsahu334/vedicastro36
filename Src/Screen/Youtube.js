import React from 'react';
import { View, StyleSheet, FlatList, Text } from 'react-native';
import { WebView } from 'react-native-webview';
// import { useSelector } from 'react-redux';
import theme from '../utils/theme';

const Youtube = ({ route }) => {
  const embedUrl = `https://www.youtube.com/embed/v=a-so3y64mRg`;
//   const videos= useSelector(({video})=>video?.data)
//   console.log(videos);
const video = route?.params?.video

  return (
    <View style={styles.container}>
   <View style={{height:250,width:"100%",paddingHorizontal:5,marginVertical:10}}>
                {/* <Text style={{fontSize:18,fontWeight:"bold",marginLeft:10,color:"white"}}>{item?.title}</Text>      */}
        <WebView
            source={{ uri: embedUrl }}
            allowsFullscreenVideo={true}
            javaScriptEnabled={true}
            domStorageEnabled={true}
          />
                 </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:theme.colors.primary
  },
});

export default Youtube;
