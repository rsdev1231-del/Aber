import { useNavigation } from "@react-navigation/native";
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ImageBackground,
} from "react-native";

const HomeScreen = () => {
  const navigation = useNavigation<any>();
  return (
    <View style={styles.container}>

      <ImageBackground
        source={require("../assets/map1.png")}
        style={styles.map}
        resizeMode="cover"
      />

      
      <TouchableOpacity style={styles.applyBar} onPress={()=>{navigation.navigate("Vehicle")}}>
        <Text style={styles.applyText}>Apply</Text>
      </TouchableOpacity>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1, width: "100%", height: "100%" },

  pinWrapper: {
    position: "absolute",
    top: "43%",
    left: "50%",
    transform: [{ translateX: -25 }, { translateY: -50 }],
  },

  pin: {
    width: 60,
    height: 60,
  },

  addressBox: {
    position: "absolute",
    top: 50,
    width: "90%",
    alignSelf: "center",
    backgroundColor: "#fff",
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 40,
    flexDirection: "row",
    alignItems: "center",
    elevation: 8,
  },

  backArrow: { fontSize: 30, marginRight: 10 },
  addressText: { flex: 1, fontSize: 16 },
  closeIcon: { fontSize: 30, marginLeft: 10 },

  locationBtn: {
    position: "absolute",
    bottom: 140,
    right: 20,
    backgroundColor: "#fff",
    width: 55,
    height: 55,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },

  gpsIcon: { width: 28, height: 28 },

  applyBar: {
    position: "absolute",
    bottom: 30,
    width: "100%",
    backgroundColor: "#3DE8B0",
    paddingVertical: 18,
    alignItems: "center",
  },

  applyText: {
    fontSize: 20,
    color: "#fff",
    fontWeight: "700",
  },
});
