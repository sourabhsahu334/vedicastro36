import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Dimensions,
  ActivityIndicator,
  StatusBar,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Pageheader from "../components/Header";
const { width } = Dimensions.get("window");

const HomeScreen = ({ navigation }) => {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef(null);

  const fetchData = async () => {
    try {
      const response = await fetch("https://www.3am.news/api/api.php?method=homeScreen");
      const json = await response.json();
      setData(json);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 🔹 Auto-slide for carousel
  useEffect(() => {
    if (!data?.trending || data.trending.length === 0) return;
    const interval = setInterval(() => {
      const nextIndex = (activeIndex + 1) % data.trending.length;
      scrollRef.current?.scrollTo({ x: nextIndex * width, animated: true });
      setActiveIndex(nextIndex);
    }, 4000);
    return () => clearInterval(interval);
  }, [activeIndex, data?.trending]);

  const handleScroll = (event) => {
    const slide = Math.round(event.nativeEvent.contentOffset.x / width);
    setActiveIndex(slide);
  };

  const renderCategorySection = (category) => (
    <View key={category.CategoryId} style={styles.categorySection}>
      <Text style={styles.categoryTitle}>{category.CategoryName}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {category?.Posts?.map((post) => (
          <TouchableOpacity
            onPress={() => navigation.navigate("Detailpage", { PostId: post.PostId })}
            key={post.PostId}
            style={styles.categoryCard}
          >
            <Image source={{ uri: post.icon }} style={styles.categoryImage} />
            <Text style={styles.categoryPostTitle} numberOfLines={2}>
              {post.PostTitle}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#4B7BE5" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#F7F8FA" barStyle="dark-content" />
      <Pageheader navigation={navigation}/>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* 🔥 Trending Carousel */}
        <Text style={[styles.sectionTitle,{marginTop:0}]}>Trending</Text>
        <View style={styles.carouselContainer}>
          <ScrollView
            ref={scrollRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={handleScroll}
            scrollEventThrottle={16}
          >
            {data.trending.map((item, index) => (
              <TouchableOpacity
                key={index}
                activeOpacity={0.9}
                onPress={() => navigation.navigate("Detailpage", { PostId: item.PostId })}
                style={styles.trendingCard}
              >
                <Image source={{ uri: item.icon }} style={styles.trendingImage} />
                <View style={styles.trendingOverlay}>
                  <Text style={styles.trendingTitle} numberOfLines={2}>
                    {item.PostTitle}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Pagination Dots */}
          <View style={styles.pagination}>
            {data.trending.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  activeIndex === index && styles.activeDot,
                ]}
              />
            ))}
          </View>
        </View>

        {/* 🔹 Top News */}
        <Text style={styles.sectionTitle}>Top News</Text>
        <FlatList
          data={data.latestPerCategory}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => navigation.navigate("Detailpage", { PostId: item.PostId })}
              style={styles.latestCard}
            >
              <Image source={{ uri: item.icon }} style={styles.latestImage} />
              <Text style={styles.latestTitle} numberOfLines={2}>
                {item.PostTitle}
              </Text>
              <Text style={styles.latestCategory}>{item.CategoryName}</Text>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item.PostId}
          contentContainerStyle={{ paddingHorizontal: 15 }}
        />

        {/* 🔹 Category Sections */}
        {data.categorySections?.map((category) => renderCategorySection(category))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F7F8FA",
    
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight-50 : 0,
  },
  container: {
    flex: 1,
    backgroundColor: "#F7F8FA",
  },
  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  sectionTitle: {
    fontSize: 20,
    marginVertical: 12,
    marginLeft: 18,
    color: "#222",
    letterSpacing: 0.5,
    fontWeight: "700",
  },

  // 🔥 Carousel Styles
  carouselContainer: {
    position: "relative",
    marginBottom: 20,
  },
  trendingCard: {
    width,
    height: 220,
    // borderRadius: 14,
    overflow: "hidden",
  },
  trendingImage: {
    width: "100%",
    height: "100%",
  },
  trendingOverlay: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: "rgba(0,0,0,0.45)",
    padding: 12,
  },
  trendingTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    lineHeight: 22,
  },
  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#ccc",
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: "#000",
    width: 10,
  },

  latestCard: {
    width: width * 0.55,
    marginRight: 15,
    borderRadius: 14,
    overflow: "hidden",
    backgroundColor: "#FFFFFF",
    borderWidth: 0.5,
    borderColor: "#E4E6EB",
  },
  latestImage: {
    width: "100%",
    height: 130,
    borderBottomWidth: 0.5,
    borderBottomColor: "#EEE",
  },
  latestTitle: {
    paddingHorizontal: 10,
    paddingTop: 8,
    fontSize: 14,
    color: "#222",
    lineHeight: 20,
  },
  latestCategory: {
    paddingHorizontal: 10,
    paddingBottom: 10,
    fontSize: 12,
    color: "#777",
  },
  categorySection: {
    marginTop: 20,
  },
  categoryTitle: {
    fontSize: 18,
    marginLeft: 18,
    marginBottom: 10,
    color: "#222",
    letterSpacing: 0.3,
    fontWeight: "600",
  },
  categoryCard: {
    width: width * 0.6,
    marginHorizontal: 10,
    borderRadius: 14,
    overflow: "hidden",
    backgroundColor: "#FFFFFF",
    borderWidth: 0.5,
    borderColor: "#E4E6EB",
  },
  categoryImage: {
    width: "100%",
    height: 140,
    borderBottomWidth: 0.5,
    borderBottomColor: "#EEE",
  },
  categoryPostTitle: {
    padding: 10,
    fontSize: 14,
    color: "#333",
    lineHeight: 20,
  },
});
