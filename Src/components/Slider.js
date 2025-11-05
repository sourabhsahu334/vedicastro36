// components/ImageSlider.js
import React, { useRef, useEffect, useState, useMemo } from 'react';
import {
  View,
  Image,
  StyleSheet,
  Dimensions,
  Animated,
  FlatList,
  TouchableOpacity,
  Platform,
} from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const normalizeSource = (img) => {
  if (!img) return null;
  if (typeof img === 'string') return { uri: img };
  if (typeof img === 'number') return img;           // require('...png')
  if (img.uri) return { uri: img.uri };
  return null;
};

const ImageSlider = ({
  images = [],
  height = 140,
  autoPlay = false,
  autoPlayInterval = 3000,
  loop = true,
  dotSize = 8,
  dotSpacing = 6,
  dotActiveScale = 1.6,
  resizeMode = 'cover',
  onIndexChange,
}) => {
  const data = useMemo(() => images.map(normalizeSource).filter(Boolean), [images]);
  const [index, setIndex] = useState(0);
  const listRef = useRef(null);
  const scrollX = useRef(new Animated.Value(0)).current;

  // Auto play
  useEffect(() => {
    if (!autoPlay || data.length <= 1) return;
    const id = setInterval(() => {
      setIndex((prev) => {
        const next = prev + 1;
        const target = next >= data.length ? (loop ? 0 : prev) : next;
        if (listRef.current && target !== prev) {
          listRef.current.scrollToIndex({ index: target, animated: true });
        }
        return target;
      });
    }, autoPlayInterval);
    return () => clearInterval(id);
  }, [autoPlay, autoPlayInterval, data.length, loop]);

  const onMomentumEnd = (e) => {
    const newIndex = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
    setIndex(newIndex);
    onIndexChange && onIndexChange(newIndex);
  };

  const renderItem = ({ item }) => (
    <View style={[styles.slide, { width: SCREEN_WIDTH, height }]}>
      <Image source={item} style={{height:height,width:'100%'}} resizeMode={resizeMode} />
    </View>
  );

  const keyExtractor = (_, i) => `img-${i}`;

  return (
    <View style={[styles.container, { height }]}>
      <Animated.FlatList
        ref={listRef}
        data={data}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        onMomentumScrollEnd={onMomentumEnd}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
        initialScrollIndex={0}
        getItemLayout={(_, i) => ({
          length: SCREEN_WIDTH,
          offset: SCREEN_WIDTH * i,
          index: i,
        })}
      />

      {/* Dots */}
      {data.length > 1 && (
        <View style={styles.dotsWrap} pointerEvents="none">
          {data.map((_, i) => {
            const inputRange = [(i - 1) * SCREEN_WIDTH, i * SCREEN_WIDTH, (i + 1) * SCREEN_WIDTH];
            const scale = scrollX.interpolate({
              inputRange,
              outputRange: [1, dotActiveScale, 1],
              extrapolate: 'clamp',
            });
            const opacity = scrollX.interpolate({
              inputRange,
              outputRange: [0.4, 1, 0.4],
              extrapolate: 'clamp',
            });
            return (
              <Animated.View
                key={`dot-${i}`}
                style={[
                  styles.dot,
                  {
                    width: dotSize,
                    height: dotSize,
                    marginHorizontal: dotSpacing,
                    transform: [{ scale }],
                    opacity,
                  },
                ]}
              />
            );
          })}
        </View>
      )}

      {/* Optional: tap areas to navigate (hidden but handy) */}
      {data.length > 1 && (
        <>
          <TouchableOpacity
            style={[styles.tapZone, { left: 0 }]}
            activeOpacity={0.6}
            onPress={() => {
              const target = Math.max(0, index - 1);
              listRef.current?.scrollToIndex({ index: target, animated: true });
            }}
          />
          <TouchableOpacity
            style={[styles.tapZone, { right: 0 }]}
            activeOpacity={0.6}
            onPress={() => {
              const target = Math.min(data.length - 1, index + 1);
              listRef.current?.scrollToIndex({ index: target, animated: true });
            }}
          />
        </>
      )}
    </View>
  );
};

export default ImageSlider;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#000', // black background
    position: 'relative',
    overflow: 'hidden'
  },
  slide: {
    backgroundColor: '#000',
  },
  dotsWrap: {
    position: 'absolute',
    bottom: 12,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    backgroundColor: '#fff',
    borderRadius: 999,
  },
  tapZone: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: '35%',
  },
});
