import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Share,
  Platform,
  Linking,
} from "react-native";
import axios from "axios";
import Ionicons from "react-native-vector-icons/Ionicons";
import Pageheader from "../components/Header";

const NewsDetailScreen = ({ route,navigation }) => {
  const { PostId } = route.params;
  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchNewsDetail();
  }, []);
const openLink = (url) => {
    if (url && url.trim() !== "") {
      Linking.openURL(url).catch((err) => console.error("Failed to open URL:", err));
    }
  };

  const fetchNewsDetail = async () => {
    try {
      const response = await axios.get(
        `https://www.3am.news/api/api.php?method=newsDetail&PostId=${PostId}`
      );
      if (response.data.status === "success") {
        console.log(response.data.postDetail)
        setNews(response.data.postDetail);
      } else {
        setError("Failed to load news");
      }
    } catch (err) {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const onShare = async () => {
    try {
      await Share.share({
        title: news?.PostTitle,
        message: `${news?.PostTitle}\n\nRead more at: https://www.3am.news/post/${PostId}`,
      });
    } catch (error) {
      console.log("Error sharing:", error);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#000" />
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.center}>
          <Text>{error}</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
            <Pageheader navigation={navigation}/>

      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>{news.PostTitle}</Text>
        <Text style={styles.date}>Post Date: {news.PostDate?.split(' ')?.[0]} , Posted By: {news.Author}</Text>
        <Image source={{ uri: news.Image }} style={styles.image} />
        <Text style={styles.content}>
          {news.PostDetails.replace(/<\/?[^>]+(>|$)/g, "")}
        </Text>
        <TouchableOpacity onPress={()=>openLink(news.url)} style={{marginTop:-50,marginBottom:20}}><Text style={{color:'#dc3545',marginTop:20}}>Read More...</Text></TouchableOpacity>
        {/* Share Button */}
        <TouchableOpacity style={styles.shareButton} onPress={onShare}>
          <Text style={styles.shareButtonText}>Share</Text>
          <Ionicons style={{marginLeft:5,marginTop:3}} name="arrow-forward" size={19} color="white" />
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
    // paddingTop: Platform.OS === "android" ? 25 : 0,
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
  },
  date: {
    fontSize: 12,
    color: "#888",
    marginBottom: 16,
  },
  image: {
    width: "100%",
    height: 200,
    marginBottom: 16,
    borderRadius: 8,
  },
  content: {
    fontSize: 16,
    lineHeight: 24,
    color: "#333",
    marginBottom: 30,
    textAlign:'justify'
  },
  shareButton: {
    backgroundColor: "#007bff",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 40,
    flexDirection:'row',
    justifyContent:'center',
    alignItems:'center'
  },
  shareButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default NewsDetailScreen;
