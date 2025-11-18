import React, { useState, useEffect, useRef } from 'react';
import { ScrollView, Image, StyleSheet, View, Dimensions, TouchableOpacity } from 'react-native';
import { navigate } from '../../App';

const HorizontalPhotoScrollView2 = ({ slider }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const scrollViewRef = useRef(null);
  const { width } = Dimensions.get('window');
  const itemHeight = 160;

  useEffect(() => {
    const interval = setInterval(() => {
      const newIndex = (currentImageIndex + 1) % (slider?.length || 1);
      scrollViewRef.current?.scrollTo({
        x: newIndex * width,
        animated: true,
      });
      setCurrentImageIndex(newIndex);
    }, 2500);

    return () => clearInterval(interval);
  }, [currentImageIndex, slider?.length]);

  return (
    <ScrollView
      ref={scrollViewRef}
      horizontal
      pagingEnabled
      snapToInterval={width}  // Ensures each scroll lands on one full image
      snapToAlignment="center"
      decelerationRate="fast"  // Ensures smooth snapping
      showsHorizontalScrollIndicator={false}
      onMomentumScrollEnd={(event) => {
        const imageIndex = Math.round(event.nativeEvent.contentOffset.x / width);
        setCurrentImageIndex(imageIndex);
      }}
    >
      {slider?.map((item, index) => (
        <View key={index} style={{ width, height: itemHeight }}>
          <TouchableOpacity onPress={() => navigate("Wallet")}>
            <Image
              source={{ uri: item }}
              resizeMode="cover"
              style={[styles.image, { width, height: itemHeight, borderRadius: 10 }]}
            />
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  image: {
    borderRadius: 10,
  },
});

export default HorizontalPhotoScrollView2;
