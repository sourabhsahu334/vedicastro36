import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import React from 'react';
import theme from '../../utils/theme';

export const CustomButton = ({
  text,
  marginTop,
  onPressfuntion,
  loading,
  bg,
  width,
  textColor,
  textStyle,
  borderRadius,
  style,
  children, // Fix the typo from "childre" to "children"
  disabled
}) => {
  return loading ? (
    <ActivityIndicator
      style={{ marginTop: marginTop }}
      size={'large'}
      color={theme.colors.primary}
    />
  ) : (
    <TouchableOpacity
    disabled={disabled}
      onPress={onPressfuntion}
      style={{
        backgroundColor: bg || theme.colors.primary,
        width: width || '100%',
        height: 45,
        borderRadius: borderRadius || 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: marginTop,
        paddingHorizontal: 17,
        ...style,
      }}
    >
      {children ? (
        // Render children in the center if provided
        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
          {children}
        </View>
      ) : (
        // Render default text if no children
        <Text
          style={{
            fontSize: 17,
            color: textColor || 'white',...textStyle
          }}
        >
          {text}
        </Text>
      )}
    </TouchableOpacity>
  );
};
