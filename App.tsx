import { StatusBar } from "expo-status-bar";
import { StyleSheet, View } from "react-native";
// import IntroScreen from "./src/screens/IntroScreen";
import ContactUsScreen from "./src/screens/ContactUsScreen";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import HomeScreen from "./src/screens/HomeScreen";
import PaymentScreen from "./src/screens/PaymentScreen";

export default function App() {
  return (
    <>
      <SafeAreaProvider>
        <SafeAreaView>
          <StatusBar style="dark" />
          <View style={styles.container}>
            {/* <IntroScreen /> */}
            {/* <ContactUsScreen /> */}
            {/* <HomeScreen /> */}
            <PaymentScreen />
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    paddingHorizontal: 16,
  },
});
