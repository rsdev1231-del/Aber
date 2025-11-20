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

const VehicleScreen = () => {
  const navigation = useNavigation<any>();
  return (
    <View style={styles.container}>

      <ImageBackground
        source={require("../assets/map2.png")}
        style={styles.map}
        resizeMode="cover"
      />

      {/* BACK BUTTON */}
      <TouchableOpacity style={styles.backBtn}     onPress={() => {navigation.goBack()}}>
        <Text style={styles.backArrow}>‹</Text>
      </TouchableOpacity>

  

      {/* BOTTOM CARD */}
      <View style={styles.bottomCard}>

  

        {/* REQUEST BUTTON */}
        <TouchableOpacity style={styles.requestBtn} onPress={()=>{navigation.navigate("Driver")}}>
          <Text style={styles.requestText}>Request</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default VehicleScreen;



const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1, width: "100%", height: "100%" },


  backBtn: {
    position: "absolute",
    top: 50,
    left: 20,
    backgroundColor: "#fff",
    width: 60,
    height: 60,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
  },
  backArrow: { fontSize: 30, color: "#555" },

  marker: {
    position: "absolute",
    width: 50,
    height: 50,
  },

  route: {
    position: "absolute",
    top: "30%",
    left: "40%",
    width: 180,
    height: 200,
  },

  car: {
    position: "absolute",
    width: 40,
    height: 40,
  },

  bottomCard: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: "#fff",
    paddingTop: 15,
    paddingBottom: 30,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    elevation: 10,
    marginHorizontal:10
  },

  handle: {
    width: 45,
    height: 6,
    backgroundColor: "#ccc",
    alignSelf: "center",
    borderRadius: 4,
    marginBottom: 15,
  },

  cardHeader: {
    flexDirection: "row",
    paddingHorizontal: 20,
    alignItems: "center",
    marginBottom: 20,
  },

  carIcon: { width: 55, height: 55 },

  carTitle: { fontSize: 20, fontWeight: "700", marginBottom: 3 },
  carSubtitle: { color: "#777", fontSize: 14 },

  price: { color: "#FF3D55", fontSize: 20, fontWeight: "700" },
  time: { color: "#777", fontSize: 14 },

  optionRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: 20,
    marginBottom: 20,
  },

  optionItem: {
    alignItems: "center",
  },

  optIcon: { width: 35, height: 35, marginBottom: 6 },
  optText: { color: "#555", fontSize: 15 },

  requestBtn: {
    backgroundColor: "#2BE6A6",
    marginHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  requestText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
  },
});
