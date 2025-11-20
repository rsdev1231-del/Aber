import { useNavigation } from '@react-navigation/native';
import React, { useEffect } from 'react';
import { View, Text, Image, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const OnboardingOne = () => {
      const navigation = useNavigation<any>();
      useEffect(() => {
        const timer = setTimeout(() => {
          navigation.navigate("OnboardingThree");
        }, 1000);
        return () => {
          clearTimeout(timer);
        };
      }, []);
  return (
    <View style={styles.container}>


      <Image
        source={require('../assets/onboarding1.png')}
        style={styles.illustration}
        resizeMode="contain"
      />


      <Text style={styles.title}>Request Ride</Text>


      <Text style={styles.subtitle}>
        Request a ride get picked up by a nearby community driver
      </Text>


      <View style={styles.dotsContainer}>
        <View style={[styles.dot, styles.activeDot]} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>

    </View>
  );
};

export default OnboardingOne;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center'
  },

  illustration: {
    width: width *0.65,
    height: width * 0.65 ,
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
    marginTop:30
  },

  dotsContainer: {
    flexDirection: 'row',
    marginTop: 40,
    position:'absolute',
    bottom:40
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
