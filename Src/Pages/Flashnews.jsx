import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  Linking,
  FlatList,
  Dimensions,
  Animated,
  Easing,
  Share,
  PanResponder,
} from "react-native";
import axios from "axios";
import Ionicons from "react-native-vector-icons/Ionicons";
import Pageheader from "../components/Header";

const height = Dimensions.get("window").height - 45;
const width = Dimensions.get("window").width;

export default function FlashNewsScreen({navigation}) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const bounceAnim = useRef(new Animated.Value(0)).current;

  // Arrow bounce animation
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(bounceAnim, {
          toValue: -10,
          duration: 600,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(bounceAnim, {
          toValue: 0,
          duration: 600,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [bounceAnim]);

  // Fetch flash news
  const fetchData = async () => {
    try {
      const res = await axios.get("https://www.3am.news/api/api.php?method=flashNews");
      if (res.data?.response) setData(res.data.response);
    } catch (error) {
      console.log("Error fetching flash news:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleEndReached = () => {
    if (data.length > 0) {
      setData((prev) => [...prev, ...prev]);
    }
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, width: "100%" ,backgroundColor:"#f9f9f9"}}>
      <Pageheader navigation={navigation} />
      <FlatList
        data={data}
        renderItem={({ item }) => (
          <FlashNewsItem item={item} bounceAnim={bounceAnim} />
        )}
        keyExtractor={(_, i) => i.toString()}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={height}
        decelerationRate="fast"
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.7}
      />
    </View>
  );
}

// ✅ Child component (safe place for hooks)
const FlashNewsItem = ({ item, bounceAnim }) => {
  const panX = useRef(new Animated.Value(0)).current;
  const SWIPE_THRESHOLD = -60; // 👈 Half swipe to left

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${item.PostTitle}\n\nRead more: ${item.PostUrl}`,
      });
    } catch (error) {
      console.error("Share error:", error);
    }
  };

  const openLink = (url) => {
    if (url && url.trim() !== "") {
      Linking.openURL(url).catch((err) =>
        console.error("Failed to open URL:", err)
      );
    }
  };

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) =>
        Math.abs(gesture.dx) > 15 && Math.abs(gesture.dy) < 20,
      onPanResponderMove: (_, gesture) => {
        // 👇 Restrict swipe visually to left direction
        if (gesture.dx < 0 && gesture.dx > -120) {
          panX.setValue(gesture.dx);
        }
      },
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx < SWIPE_THRESHOLD) {
          // 👈 Swipe left triggers share
          Animated.timing(panX, {
            toValue: -80,
            duration: 150,
            useNativeDriver: false,
          }).start(() => {
            handleShare();
            Animated.spring(panX, {
              toValue: 0,
              useNativeDriver: false,
            }).start();
          });
        } else {
          Animated.spring(panX, {
            toValue: 0,
            useNativeDriver: false,
          }).start();
        }
      },
    })
  ).current;

  return (
    <Animated.View
      {...panResponder.panHandlers}
      style={{
        transform: [{ translateX: panX }],
      }}
    >
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => openLink(item.PostUrl)}
        style={{
          width,
          height,
          backgroundColor: "#f9f9f9",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {/* Category */}
        <View
          style={{
            flex: 1,
            justifyContent: "flex-start",
            flexDirection: "row",
            width: "100%",
            paddingHorizontal: 3,
            marginTop: 120,
          }}
        >
          <Text style={{ color: "black", fontSize: 14 }}>{item.Category}</Text>
          <Text style={{ color: "black", fontSize: 14 }}>
            {" "}
            / {item.SubCategor}
          </Text>
        </View>

        {/* Image */}
        <Image
          source={{ uri: item.photo }}
          style={{
            width: "100%",
            height: 300,
            marginBottom: height - 390 - 50,
            resizeMode: "cover",
          }}
        />

        {/* Title */}
        <View
          style={{
            width: "100%",
            padding: 10,
            position: "absolute",
            bottom: height - 470 - 50,
          }}
        >
          <Text
            style={{
              fontSize: 14,
              color: "rgba(0,0,0,0.5)",
              textAlign: "justify",
            }}
          >
            {item.PostTitle}
          </Text>
        </View>

        {/* Animated Arrow */}
        <Animated.View
          style={{
            position: "absolute",
            bottom: height - 560 - 50,
            right: width / 2 - 20,
            height: 40,
            width: 40,
            justifyContent: "center",
            alignItems: "center",
            borderWidth: 1,
            borderColor: "rgba(0,0,0,0.5)",
            borderRadius: 100,
            transform: [{ translateY: bounceAnim }],
          }}
        >
          <Ionicons name="arrow-down" size={24} color="rgba(0,0,0,0.5)" />
        </Animated.View>
      </TouchableOpacity>
    </Animated.View>
  );
};

