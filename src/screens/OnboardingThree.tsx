import { useNavigation } from '@react-navigation/native';
import React, { useEffect } from 'react';
import { View, Text, Image, StyleSheet, Dimensions } from 'react-native';
import CustomButton from '../components/CustomButton';

const { width } = Dimensions.get('window');

const OnboardingThree = () => {
  const navigation = useNavigation<any>();
  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/onboarding3.png')}
        style={styles.illustration}
        resizeMode="contain"
      />
      <Text style={styles.title}>Track your ride</Text>

      <Text style={styles.subtitle}>
        Know your driver in advance and be able to view current location in real
        time on the map
      </Text>

      <CustomButton
        title="Get Started"
        onPress={() => navigation.navigate('Signin')}
        style={{ justifyContent:'flex-end', marginTop:50 }}
      />

      <View style={styles.dotsContainer}>
        <View style={styles.dot} />
        <View style={styles.dot} />
        <View style={[styles.dot, styles.activeDot]} />
      </View>
    </View>
  );
};

export default OnboardingThree;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  illustration: {
    width: width * 0.65,
    height: width * 0.65,
    marginBottom: 30,
  },

  title: {
    fontSize: 28,
    fontWeight: '600',
    color: '#000',
    marginTop: 10,
    marginBottom: 10,
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 16,
    color: '#000',
    textAlign: 'center',
    lineHeight: 22,
    width: width * 0.65,
    marginTop: 30,
  },

  dotsContainer: {
    flexDirection: 'row',
    marginTop: 40,
    position: 'absolute',
    bottom: 40,
  },

  dot: {
    width: 25,
    height: 6,
    borderRadius: 5,
    backgroundColor: '#E5E5E5',
    marginHorizontal: 5,
  },

  activeDot: {
    backgroundColor: '#4ED5A6', 
  },
});
