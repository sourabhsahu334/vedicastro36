import React, { useState } from "react";
import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  NativeScrollEvent,
  NativeSyntheticEvent,
} from "react-native";
import theme from "../../utils/theme";

const { width } = Dimensions.get("window");

const COLORS = {
  primary2: "#ea580c",
  primaryOpacity: "#dee6f4",
  background: "#0b0f19",
  text: "#000000",
};

const slides = [
  {
    id: "1",
    image: require("../../assets/3.png"),
    title: "We are not like old school news",
  },
  {
    id: "2",
    image: require("../../assets/2.png"),
    title: "Personalise your feed",
  },
  {
    id: "3",
    image: require("../../assets/1.png"),
    title: "Flash news for quick update",
  },
];

const OnboardingCarousel = ({navigation}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const slideIndex = Math.round(event.nativeEvent.contentOffset.x / width);
    setActiveIndex(slideIndex);
  };

  const handleNext = () => {
    // You can replace this with navigation logic
    navigation.replace("Tabs");
    console.log("Next button pressed!");
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={slides}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        onScroll={handleScroll}
        renderItem={({ item }) => (
          <View style={styles.slide}>
            <View style={{backgroundColor:'rgba(0,0,0,.1)',width:'100%',paddingVertical:10,borderRadius:10,paddingHorizontal:10}}>
              <Text  style={styles.text}>{item.title}</Text>
            </View>

            <Image
              source={item.image}
              resizeMode="contain"
              style={styles.image}
            />

            <View style={styles.timeBox}>
              <Text style={styles.timeText}>3AM</Text>
            </View>
          </View>
        )}
      />

      {/* Dots */}
      <View style={styles.dotContainer}>
        {slides.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              {
                backgroundColor:
                  index === activeIndex
                    ? COLORS.primary2
                    : COLORS.primaryOpacity,
              },
            ]}
          />
        ))}
      </View>

      {/* Show button only on last page */}
      {activeIndex === slides.length - 1 && (
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextText}>Next</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default OnboardingCarousel;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    justifyContent: "center",
  },
  slide: {
    width: width,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  image: {
    width: width * 0.6,
    height: 300,
    marginBottom: 20,
  },
  text: {
    color: "black",
    opacity: 0.7,
    fontSize: 25,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 20,
  },
  timeBox: {
    backgroundColor: COLORS.primaryOpacity,
    paddingVertical: 6,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  timeText: {
    color: COLORS.background,
    fontSize: 25,
    fontWeight: "700",
    opacity: 0.7,
  },
  dotContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 25,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 6,
  },
  nextButton: {
    position: "absolute",
    bottom: 50,
    alignSelf: "center",
    backgroundColor: COLORS.primary2,
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 25,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  nextText: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
  },
});
