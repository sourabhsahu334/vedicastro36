import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useState, useRef } from "react";
import {
  SafeAreaView,
  StatusBar,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import theme from "../../utils/theme";

const THEME = {
  primary: "#10b981",
  background: "#ffffff",
  text: "#0f172a",
  border: "#e2e8f0",
  error: "#ef4444",
};

const API_BASE = "https://abroad.gurudisha.com/api/activity.php";
const OTP_LENGTH = 4;

const LoginScreen = ({navigation}) => {
  const [mobile, setMobile] = useState();
  const [name, setName] = useState("");
  const [step, setStep] = useState("mobile"); // mobile | register | otp
  const [loading, setLoading] = useState(false);
  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));
  const inputsRef = useRef([...Array(OTP_LENGTH)].map(() => React.createRef()));

  const showAlert = (msg) => alert(msg);

  useState(()=>{
if(__DEV__){
  setMobile("9479536321")
}
  },[])

  const getJson = async (url) => {
    const res = await fetch(url);
    const text = await res.text();
    try {
      return JSON.parse(text);
    } catch {
      return {};
    }
  };

  const handleLogin = async () => {
    if (mobile.length !== 10) {
      showAlert("Please enter a valid 10-digit mobile number");
      return;
    }
    setLoading(true);
    try {
      const url = `${API_BASE}?method=login&mobile=${mobile}`;
      const data = await getJson(url);
      alert(data?.response?.otp)

      if (data?.response?.status === 1) {
        // User already registered → Go to OTP screen
        setStep("otp");
        setOtp(Array(OTP_LENGTH).fill(""));
        setTimeout(() => inputsRef.current[0]?.current?.focus(), 200);
      } else {
        // Not registered → Ask for name
        setStep("register");
      }
    } catch {
      showAlert("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    if (!name.trim()) {
      showAlert("Please enter your name to register");
      return;
    }
    setLoading(true);
    try {
      const url = `${API_BASE}?method=register&mobile=${mobile}&name=${encodeURIComponent(
        name.trim()
      )}`;
      const data = await getJson(url);
      if (data?.response?.status === 1) {
        setStep("otp");
        setOtp(Array(OTP_LENGTH).fill(""));
        setTimeout(() => inputsRef.current[0]?.current?.focus(), 200);
      } else {
        showAlert("Registration failed. Please try again.");
      }
    } catch {
      showAlert("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    const code = otp.join("");
    if (code.length !== OTP_LENGTH) {
      showAlert("Please enter valid OTP");
      return;
    }
    setLoading(true);
    try {
      const url = `${API_BASE}?method=otp&mobile=${mobile}&otp=${code}`;
      const data = await getJson(url);

      if (data?.response?.status === 1) {
        AsyncStorage.setItem("user", JSON.stringify(data.response));
        // showAlert("Login successful!");
        navigation.navigate('Tabs')
        // ✅ Navigate or save login state here
      } else {
        showAlert("Invalid OTP. Please try again.");
      }
    } catch {
      showAlert("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const onChangeOtp = (i, val) => {
    const clean = val.replace(/\D/g, "");
    const newOtp = [...otp];
    newOtp[i] = clean;
    setOtp(newOtp);
    if (clean && i < OTP_LENGTH - 1) {
      inputsRef.current[i + 1]?.current?.focus();
    }
  };

  const onKeyPressOtp = (i, e) => {
    if (e.nativeEvent.key === "Backspace" && !otp[i] && i > 0) {
      inputsRef.current[i - 1]?.current?.focus();
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={THEME.background} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.container}>
          <Text style={styles.title}>GuruDisha Abroad</Text>

          {step === "mobile" && (
            <View>
              <Text style={styles.label}>Enter Mobile Number</Text>
              <TextInput
                style={styles.input}
                placeholder="10-digit mobile number"
                keyboardType="number-pad"
                maxLength={10}
                value={mobile}
                onChangeText={(t) => setMobile(t.replace(/\D/g, ""))}
              />

              <TouchableOpacity
                style={styles.button}
                onPress={handleLogin}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.buttonText}>Continue</Text>
                )}
              </TouchableOpacity>
            </View>
          )}

          {step === "register" && (
            <View>
              <Text style={styles.label}>Enter Full Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Your name"
                value={name}
                onChangeText={setName}
              />

              <TouchableOpacity
                style={styles.button}
                onPress={handleRegister}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.buttonText}>Register & Get OTP</Text>
                )}
              </TouchableOpacity>
            </View>
          )}

          {step === "otp" && (
            <View>
              <Text style={styles.label}>
                Enter OTP sent to +91 {mobile}
              </Text>
              <View style={styles.otpRow}>
                {otp.map((d, i) => (
                  <TextInput
                    key={i}
                    ref={inputsRef.current[i]}
                    style={[styles.otpBox, d && { borderColor: THEME.primary }]}
                    keyboardType="number-pad"
                    maxLength={1}
                    value={d}
                    onChangeText={(t) => onChangeOtp(i, t)}
                    onKeyPress={(e) => onKeyPressOtp(i, e)}
                    textAlign="center"
                  />
                ))}
              </View>

              <TouchableOpacity
                style={styles.button}
                onPress={handleVerifyOtp}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.buttonText}>Verify & Continue</Text>
                )}
              </TouchableOpacity>

              <TouchableOpacity onPress={() => setStep("mobile")}>
                <Text style={styles.link}>Change Mobile Number</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </KeyboardAvoidingView>
      <TouchableOpacity style={{marginTop:'auto'}}>
        <Text style={{color:theme.colors.primary}}>Skip</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: THEME.background },
  container: { flex: 1, padding: 20, justifyContent: "center" },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: THEME.primary,
    textAlign: "center",
    marginBottom: 30,
  },
  label: { fontSize: 15, color: THEME.text, marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: THEME.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: THEME.text,
    marginBottom: 16,
  },
  button: {
    backgroundColor: THEME.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  otpRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 20,
  },
  otpBox: {
    width: 60,
    height: 60,
    borderWidth: 2,
    borderColor: THEME.border,
    borderRadius: 12,
    fontSize: 20,
    fontWeight: "700",
    color: THEME.text,
  },
  link: {
    textAlign: "center",
    marginTop: 12,
    color: THEME.primary,
    fontWeight: "700",
  },
});
