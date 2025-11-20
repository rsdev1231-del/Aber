import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
} from 'react-native';

const SigninScreen = () => {

  const navigation =useNavigation<any>();
  const [phone, setPhone] = useState("");

  return (
    <View style={styles.container}>
      <View style={styles.topSection}>
        <Image
          source={require('../assets/city.png')}
          style={styles.cityImage}
          resizeMode="cover"
        />
      </View>

      <View style={styles.whiteSection}>
        
     
        <View style={styles.card}>
          
   
          <View style={styles.tabRow}>
            <Text style={styles.inActiveTab}>Sign Up</Text>

            <View style={{ alignItems: "center" }}>
              <Text style={styles.activeTab}>Sign In</Text>
              <View style={styles.activeUnderline} />
            </View>
          </View>

          <Text style={styles.loginText}>Login with your phone number</Text>

      
          <View style={styles.phoneContainer}>
            
            <TouchableOpacity style={styles.flagBox}>
              <Image
                source={{ uri: "https://flagcdn.com/w20/vn.png" }}
                style={styles.flag}
              />
              <Text style={{ marginLeft: 6 }}>▼</Text>
            </TouchableOpacity>

            <View style={styles.codeBox}>
              <Text style={styles.codeText}>+84</Text>
            </View>

            <TextInput
              keyboardType="numeric"
              style={styles.phoneInput}
              placeholder="Phone number"
              placeholderTextColor="#999"
              value={phone}
              onChangeText={setPhone}
            />

            {phone.length > 0 && (
              <TouchableOpacity onPress={() => setPhone("")} style={styles.clearButton}>
                <Text style={styles.clearText}>×</Text>
              </TouchableOpacity>
            )}
          </View>

          <TouchableOpacity style={styles.nextBtn} onPress={()=>{navigation.navigate('Home')}}>
            <Text style={styles.nextBtnText}>Next</Text>
          </TouchableOpacity>
        </View>
      </View>

    </View>
  );
};

export default SigninScreen;



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  topSection: {
    height: "32%",
    backgroundColor: "#4ED5A6",
    justifyContent: "flex-end",
    alignItems: "center",
  },

  cityImage: {
    width: "100%",
    height: "100%",
  },

  whiteSection: {
    flex: 1,
    backgroundColor: "#ffffff",
  },

  card: {
    backgroundColor: "#fff",
    marginTop: -100,
    marginHorizontal: 20,
    // borderRadius: 20,
    padding: 25,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 5,
  },

  tabRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
  },

  activeTab: {
    fontSize: 28,
    fontWeight: "700",
    color: "#111",
  },

  inActiveTab: {
    fontSize: 28,
    fontWeight: "600",
    color: "#bfbfbf",
  },

  activeUnderline: {
    height: 4,
    width: 45,
    backgroundColor: "#29d29b",
    borderRadius: 4,
    marginTop: 3,
  },

  loginText: {
    fontSize: 18,
    color: "#222",
    marginBottom: 20,
    fontWeight: "500",
    marginTop:50
  },

  phoneContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 14,
    height: 60,
    paddingHorizontal: 12,
    marginTop:10
  },

  flagBox: {
    flexDirection: "row",
    alignItems: "center",
    paddingRight: 10,
  },

  flag: {
    width: 24,
    height: 16,
  },

  codeBox: {
    borderRightWidth: 1,
    borderColor: "#ddd",
    paddingRight: 10,
    marginRight: 10,
  },

  codeText: {
    fontSize: 18,
    fontWeight: "600",
  },

  phoneInput: {
    flex: 1,
    fontSize: 18,
  },

  clearButton: {
    paddingHorizontal: 10,
  },

  clearText: {
    fontSize: 26,
    color: "#777",
  },

  nextBtn: {
    backgroundColor: "#29d29b",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 30,
  },

  nextBtnText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
  },
});
