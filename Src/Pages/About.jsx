import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Linking,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import Pageheader from "../components/Header";

export default function AboutLinksScreen({navigation}) {
  const openLink = (url) => {
    Linking.openURL(url).catch((err) =>
      console.error("Failed to open URL:", err)
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Pageheader navigation={navigation} />

      <View style={styles.content}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => openLink("https://www.3am.news/about.php")}
        >
          <Text style={styles.text}>About Us</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => openLink("https://www.3am.news/contact.php")}
        >
          <Text style={styles.text}>Contact Us</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => openLink("https://www.3am.news/privacy-policy.php")}
        >
          <Text style={styles.text}>Privacy Policy</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  button: {
    width: "90%",
    backgroundColor: "#dc3545",
    borderRadius: 10,
    paddingVertical: 15,
    marginVertical: 10,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
  },
  text: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});
