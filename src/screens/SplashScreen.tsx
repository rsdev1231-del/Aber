import React, { useEffect } from 'react';
import { View, Image, Text, StyleSheet, Dimensions } from 'react-native';
import OnboardingOne from './OnboardingOne';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const SplashScreen = () => {

    const navigation = useNavigation<any>();
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate("OnboardingOne");
    }, 500);
    return () => {
      clearTimeout(timer);
    };
  }, []);
  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/app_icon.png')}
        style={styles.icon}
        resizeMode="contain"
      />

      <Image
        source={require('../assets/city.png')}
        style={styles.city}
        resizeMode="cover"
      />
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4ED5A6',
    alignItems: 'center',
    justifyContent: 'center',
  },

  icon: {
    width: width * 0.5,
    height: width * 0.5,
    marginBottom: width * 0.5,
  },

  appTitle: {
    fontSize: 48,
    color: 'white',
    fontWeight: '600',
    marginTop: 10,
  },

  city: {
    position: 'absolute',
    bottom: 0,
    width: width,
    height: width * 0.45,
  },
});
