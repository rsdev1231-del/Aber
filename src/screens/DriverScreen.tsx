import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import {
  View,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Text,
  Modal,
  Image,
} from "react-native";

const DriverScreen = () => {
  const navigation = useNavigation<any>();
  
  const [showModal, setShowModal] = useState(false);

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require("../assets/driver.png")}
        style={styles.fullImage}
        resizeMode="cover"
      >


        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => {navigation.goBack()}}
        />


        <TouchableOpacity
          style={styles.confirmBtn}
          onPress={() => setShowModal(true)}
        >
          <Text style={styles.confirmText}>Confirm</Text>
        </TouchableOpacity>

      </ImageBackground>

      <Modal
        visible={showModal}
        transparent
        animationType="fade"
      >
        <View style={styles.modalOverlay}>

       
          <View style={styles.modalContent}>
            <Image
              source={require("../assets/successModal.png")} 
              style={styles.modalImage}
              resizeMode="contain"
            />


            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => setShowModal(false)}
            />

            <TouchableOpacity
              style={styles.doneBtn}
              onPress={() => {
                setShowModal(false);
                console.log("Done");
              }}
            />

          </View>
        </View>
      </Modal>
    </View>
  );
};

export default DriverScreen;





const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  fullImage: {
    flex: 1,
    width: "100%",
    height: "100%",
  },

  backBtn: {
    position: "absolute",
    top: 50,
    left: 20,
    width: 55,
    height: 55,
    zIndex: 20,
  },

  confirmBtn: {
    position: "absolute",
    bottom: 65,
    alignSelf: "center",
    width: "86%",
    paddingVertical: 16,
    backgroundColor: "#2BE6A6",
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 30,
    elevation: 6,
  },

  confirmText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
  },


  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalContent: {
    width: "90%",
    alignItems: "center",
    position: "relative",
  },

  modalImage: {
    width: "100%",
    height: 350,
  },

  cancelBtn: {
    position: "absolute",
    bottom: 15,
    left: 30,
    width: "40%",
    height: 50,
  },


  doneBtn: {
    position: "absolute",
    bottom: 15,
    right: 30,
    width: "40%",
    height: 50,
  },
});
