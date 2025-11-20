import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import SplashScreen from '../screens/SplashScreen';
import OnboardingOne from '../screens/OnboardingOne';
import OnboardingThree from '../screens/OnboardingThree';
import SigninScreen from '../screens/SigninScreen';
import VehicleScreen from '../screens/VehicleScreen';
import DriverScreen from '../screens/DriverScreen';

export type RootStackParamList = {
  Home: undefined;
  Splash: undefined;
  OnboardingOne:undefined;
  OnboardingThree:undefined;
  Signin:undefined;
  Vehicle:undefined;
  Driver:undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash">
        <Stack.Screen
          name="Splash"
          component={SplashScreen}
          options={{ headerShown: false }}
        ></Stack.Screen>
          <Stack.Screen
          name="OnboardingOne"
          component={OnboardingOne}
          options={{ headerShown: false }}
        ></Stack.Screen>
          <Stack.Screen
          name="OnboardingThree"
          component={OnboardingThree}
          options={{ headerShown: false }}
        ></Stack.Screen>
          <Stack.Screen
          name="Signin"
          component={SigninScreen}
          options={{ headerShown: false }}
        ></Stack.Screen>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        ></Stack.Screen>
        <Stack.Screen
          name="Vehicle"
          component={VehicleScreen}
          options={{ headerShown: false }}
        ></Stack.Screen>
        <Stack.Screen
          name="Driver"
          component={DriverScreen}
          options={{ headerShown: false }}
        ></Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
