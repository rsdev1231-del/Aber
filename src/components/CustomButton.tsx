import React from 'react';
import { TouchableOpacity, Text, Platform, StyleProp, ViewStyle, TextStyle } from 'react-native';

type CustomButtonProps = {
  title: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
};

export default function CustomButton({
  title,
  onPress,
  style,
  textStyle,
}: CustomButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={Platform.OS === 'android' ? 0.7 : 0.85}
      style={[
        {
          paddingHorizontal:50,
          paddingVertical:15,
          backgroundColor: '#4ED5A6',
          borderRadius: 8,
          alignSelf: 'center',
        },
        style,
      ]}
    >
      <Text style={[{ color: '#fff' }, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
}
