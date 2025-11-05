import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { View, Text, TextInput, TouchableOpacity, Animated, Easing, StyleSheet } from 'react-native';
import MaterialCommunityIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Entypo from 'react-native-vector-icons/Entypo';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import FontAwesome5Pro from 'react-native-vector-icons/FontAwesome5Pro';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import Foundation from 'react-native-vector-icons/Foundation';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Octicons from 'react-native-vector-icons/Octicons';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import Zocial from 'react-native-vector-icons/Zocial';
import theme from '../../utils/theme';
import { globalStyles } from '../../utils/GlobalStyles';

const CustomTextInput = ({
  placeholder,
  iconName,
  iconfrom,
  notfilled,
  iconSize,
  iconColor,
  iconLocation = 'left',
  value,
  setValue,
  marginTop,
  type,
  secure,
  editable,
  width,
  mandatory,
  label,
  onIconCall,
  onIconCall2,
  lines,
  style,
  focus = true,
  maxLength,
  errorMessage,
  onClickIcon,
  secondIconName,
  onChangeText,
  secondIconfrom,
  secondIconSize,
  secondIconColor,
  onClickSecondIcon,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const shakeAnimationValue = useMemo(() => new Animated.Value(0), []);
  const slideAnimationValue = useMemo(() => new Animated.Value(0), []);

  useEffect(() => {
    if (errorMessage) {
      startShakeAnimation();
      startSlideAnimation();
    } else {
      shakeAnimationValue.setValue(0);
      slideAnimationValue.setValue(0);
    }
  }, [errorMessage, shakeAnimationValue, slideAnimationValue]);

  const startShakeAnimation = useCallback(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(shakeAnimationValue, {
          toValue: 10,
          duration: 50,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnimationValue, {
          toValue: -10,
          duration: 100,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnimationValue, {
          toValue: 10,
          duration: 100,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnimationValue, {
          toValue: 0,
          duration: 50,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, [shakeAnimationValue]);

  const startSlideAnimation = useCallback(() => {
    Animated.timing(slideAnimationValue, {
      toValue: 1,
      duration: 500,
      easing: Easing.ease,
      useNativeDriver: true,
    }).start();
  }, [slideAnimationValue]);

  const interpolatedShakeAnimation = shakeAnimationValue.interpolate({
    inputRange: [-1, 1],
    outputRange: ['0deg', '0deg'],
  });

  const slideAnimation = slideAnimationValue.interpolate({
    inputRange: [0, 1],
    outputRange: [-10, 15],
  });

  const handleFocus = useCallback(() => {
    setIsFocused(true);
  }, []);

  const handleBlur = useCallback(() => {
    setIsFocused(false);
  }, []);

  const renderIcon = useMemo(() => {
    switch (iconfrom) {
      case 'MaterialCommunityIcons':
        return <MaterialCommunityIcon name={iconName} size={iconSize} color={iconColor || theme.colors.textinputVAlue} />;
      case 'AntDesign':
        return <AntDesign name={iconName} size={iconSize} color={iconColor || theme.colors.textinputVAlue} />;
      case 'Entypo':
        return <Entypo name={iconName} size={iconSize} color={iconColor || theme.colors.textinputVAlue} />;
      case 'EvilIcons':
        return <EvilIcons name={iconName} size={iconSize} color={iconColor || theme.colors.textinputVAlue} />;
      case 'Feather':
        return <Feather name={iconName} size={iconSize} color={iconColor || theme.colors.textinputVAlue} />;
      case 'FontAwesome':
        return <FontAwesome name={iconName} size={iconSize} color={iconColor || theme.colors.textinputVAlue} />;
      case 'FontAwesome5':
        return <FontAwesome5 name={iconName} size={iconSize} color={iconColor || theme.colors.textinputVAlue} />;
      case 'FontAwesome5Pro':
        return <FontAwesome5Pro name={iconName} size={iconSize} color={iconColor || theme.colors.textinputVAlue} />;
      case 'FontAwesome6':
        return <FontAwesome6 name={iconName} size={iconSize} color={iconColor || theme.colors.textinputVAlue} />;
      case 'Foundation':
        return <Foundation name={iconName} size={iconSize} color={iconColor || theme.colors.textinputVAlue} />;
      case 'Ionicons':
        return <Ionicons name={iconName} size={iconSize} color={iconColor || theme.colors.textinputVAlue} />;
      case 'MaterialIcons':
        return <MaterialIcons name={iconName} size={iconSize} color={iconColor || theme.colors.textinputVAlue} />;
      case 'Octicons':
        return <Octicons name={iconName} size={iconSize} color={iconColor || theme.colors.textinputVAlue} />;
      case 'SimpleLineIcons':
        return <SimpleLineIcons name={iconName} size={iconSize} color={iconColor || theme.colors.textinputVAlue} />;
      case 'Zocial':
        return <Zocial name={iconName} size={iconSize} color={iconColor || theme.colors.textinputVAlue} />;
      default:
        return null;
    }
  }, [iconfrom, iconName, iconSize, iconColor]);

  const renderSecondIcon = useMemo(() => {
    switch (secondIconfrom) {
      case 'MaterialCommunityIcons':
        return <MaterialCommunityIcon name={secondIconName} size={secondIconSize} color={secondIconColor || theme.colors.textinputVAlue} />;
      case 'AntDesign':
        return <AntDesign name={secondIconName} size={secondIconSize} color={secondIconColor || theme.colors.textinputVAlue} />;
      case 'Entypo':
        return <Entypo name={secondIconName} size={secondIconSize} color={secondIconColor || theme.colors.textinputVAlue} />;
      case 'EvilIcons':
        return <EvilIcons name={secondIconName} size={secondIconSize} color={secondIconColor || theme.colors.textinputVAlue} />;
      case 'Feather':
        return <Feather name={secondIconName} size={secondIconSize} color={secondIconColor || theme.colors.textinputVAlue} />;
      case 'FontAwesome':
        return <FontAwesome name={secondIconName} size={secondIconSize} color={secondIconColor || theme.colors.textinputVAlue} />;
      case 'FontAwesome5':
        return <FontAwesome5 name={secondIconName} size={secondIconSize} color={secondIconColor || theme.colors.textinputVAlue} />;
      case 'FontAwesome5Pro':
        return <FontAwesome5Pro name={secondIconName} size={secondIconSize} color={secondIconColor || theme.colors.textinputVAlue} />;
      case 'FontAwesome6':
        return <FontAwesome6 name={secondIconName} size={secondIconSize} color={secondIconColor || theme.colors.textinputVAlue} />;
      case 'Foundation':
        return <Foundation name={secondIconName} size={secondIconSize} color={secondIconColor || theme.colors.textinputVAlue} />;
      case 'Ionicons':
        return <Ionicons name={secondIconName} size={secondIconSize} color={secondIconColor || theme.colors.textinputVAlue} />;
      case 'MaterialIcons':
        return <MaterialIcons name={secondIconName} size={secondIconSize} color={secondIconColor || theme.colors.textinputVAlue} />;
      case 'OctsecondIcons':
        return <Octicons name={secondIconName} size={secondIconSize} color={secondIconColor || theme.colors.textinputVAlue} />;
      case 'SimpleLineIcons':
        return <SimpleLineIcons name={secondIconName} size={secondIconSize} color={secondIconColor || theme.colors.textinputVAlue} />;
      case 'Zocial':
        return <Zocial name={secondIconName} size={secondIconSize} color={secondIconColor || theme.colors.textinputVAlue} />;
      default:
        return null;
    }
  }, [secondIconfrom, secondIconName, secondIconSize, secondIconColor]);

  return (
    <View style={{ width: width ? width : '100%' }}>
      {label && placeholder !== 'Write here...' && (
        <View style={{ flexDirection: 'row' }}>
          <Text style={[globalStyles.text2]}>{label}</Text>
          {mandatory && <Text style={{ color: 'red', marginLeft: 3 }}>*</Text>}
        </View>
      )}
      <View style={[
        styles.inputContainer,
        {
          marginTop: marginTop || 0,
          borderColor: notfilled ? 'red' : (isFocused ? theme.colors.primary : theme.colors.cancelled),
          borderWidth: isFocused || (errorMessage && !value) ? 1 : .5,
          backgroundColor: isFocused ? "#ffefc6" : "#FAFAFA",
        },
        style
      ]}>
        <TouchableOpacity onPress={onClickIcon} disabled={!onClickIcon}>
          {iconLocation === 'left' && renderIcon}
        </TouchableOpacity>

        <TextInput
          textAlignVertical={lines ? 'top' : 'center'}
          multiline={!!lines}
          numberOfLines={lines}
          onFocus={focus ? handleFocus : null}
          onBlur={focus ? handleBlur : null}
          editable={editable}
          secureTextEntry={secure && !showPassword}
          keyboardType={type}
          style={styles.input}
          value={value}
          onChangeText={onChangeText ? (e) => onChangeText(e) : setValue}
          placeholder={placeholder || label}
          placeholderTextColor={'rgba(0,0,0,.5)'}
          maxLength={maxLength}
        />

        {secure ? (
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Feather
              name={showPassword ? 'eye' : 'eye-off'}
              size={iconSize || 20}
              color={iconColor || theme.colors.textinputVAlue}
            />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={iconLocation === 'right' ? onClickIcon : onClickSecondIcon}
            disabled={iconLocation === 'right' ? !onClickIcon : !onClickSecondIcon}
          >
            {iconLocation === 'right'
              ? onIconCall
                ? <TouchableOpacity onPress={() => { onIconCall(true); onIconCall2(label); }}>{renderIcon}</TouchableOpacity>
                : renderIcon
              : renderSecondIcon}
          </TouchableOpacity>
        )}
      </View>
      {errorMessage && !value && (
        <Animated.Text style={[
          styles.errorText,
          {
            transform: [
              { rotate: interpolatedShakeAnimation },
              { translateX: slideAnimation },
            ],
          }
        ]}>
          <Text style={styles.errorText}>{errorMessage}</Text>
        </Animated.Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    backgroundColor: '#FAFAFA',
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 20,
    borderWidth: 0.5,
    elevation: 0.5,
    marginBottom: 15,
  },
  input: {
    flex: 1,
    marginLeft: 10,
    color: 'black',
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: 5,
    marginLeft: 10,
  },
});

export default CustomTextInput;
