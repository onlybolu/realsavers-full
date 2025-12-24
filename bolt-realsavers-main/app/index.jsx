import React, { useEffect, useState } from "react";
import { account } from "../appwrite";
import { ID } from "appwrite";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  useColorScheme,
  Keyboard,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { TouchableWithoutFeedback } from "react-native";
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

// Dark theme color palette
const darkColors = {
  background: "#0a0f18",
  headerTitle: "#e0e0e0",
  headerSubtitle: "rgba(255, 255, 255, 0.6)",
  cardBackground: "rgba(255, 255, 255, 0.08)",
  cardBorder: "rgba(255, 255, 255, 0.1)",
  cardTitle: "#e0e0e0",
  cardSubtitle: "#aaaaaa",
  inputPlaceholder: "#6a6a6a",
  inputBackground: "rgba(255, 255, 255, 0.05)",
  inputBorder: "rgba(255, 255, 255, 0.15)",
  inputText: "#e0e0e0",
  buttonBackground: "#00bfff",
  buttonText: "black",
  switchText: "#aaaaaa",
  switchLink: "#00bfff",
  footerText: "#6a6a6a",
};

// Light theme color palette
const lightColors = {
  background: "#f0f2f5",
  headerTitle: "white",
  headerSubtitle: "rgba(255, 255, 255, 0.8)",
  cardBackground: "white",
  cardBorder: "#e5e7eb",
  cardTitle: "#374151",
  cardSubtitle: "#6b7280",
  inputPlaceholder: "#9ca3af",
  inputBackground: "#f9fafb",
  inputBorder: "#e5e7eb",
  inputText: "#374151",
  buttonBackground: "#6a0dad",
  buttonText: "white",
  switchText: "#6b7280",
  switchLink: "#6a0dad",
  footerText: "#9ca3af",
};

export default function AppWrapper() {
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);
  const route = useRouter();

  useEffect(() => {
    const checkSession = async () => {
      try {
        const user = await account.get();
        setCurrentUser(user);
      } catch (err) {
        setCurrentUser(null);
      } finally {
        setLoading(false);
      }
    };
    checkSession();
  }, []);

  if (loading) {
    return (
      <SafeAreaProvider>
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <ActivityIndicator size="large" />
        </View>
      </SafeAreaProvider>
    );
  }

  if (currentUser) {
    return (
      <SafeAreaProvider>
        <ContinueScreen user={currentUser} setCurrentUser={setCurrentUser} />
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <AuthScreen />
    </SafeAreaProvider>
  );
}

function ContinueScreen({ user, setCurrentUser }) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const insets = useSafeAreaInsets();
  const route = useRouter();
  const colors = isDark ? darkColors : lightColors;

  // Get initials for avatar
  const getInitials = (name, email) => {
    if (name) {
      return name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase();
    }
    return email[0].toUpperCase();
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor={colors.background}
      />

      {/* Gradient Header */}
      <LinearGradient
        colors={isDark ? ["#0a0f18", "#1c2a42"] : ["#8a2be2", "#00bfff"]}
        style={[styles.headerBackground, { paddingTop: insets.top }]}
      >
        <Text style={[styles.headerTitle, { color: colors.headerTitle }]}>Welcome Back</Text>
        <Text style={[styles.headerSubtitle, { color: colors.headerSubtitle }]}>
          We’re glad to see you again.
        </Text>
      </LinearGradient>

      {/* Centered Card */}
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View
          style={[
            styles.card,
            { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder },
          ]}
        >
       
          <View
            style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              backgroundColor: colors.buttonBackground,
              justifyContent: "center",
              alignItems: "center",
              alignSelf: "center",
              marginBottom: 15,
            }}
          >
            <Text style={{ fontSize: 28, fontWeight: "bold", color: colors.buttonText }}>
              {getInitials(user.name, user.email)}
            </Text>
          </View>

          {/* User name */}
          <Text style={[styles.cardTitle, { color: colors.cardTitle, marginBottom: 10 }]}>
            Continue as {user.name || user.email}
          </Text>

          {/* Continue Button */}
          <TouchableOpacity
            style={[styles.button, { backgroundColor: colors.buttonBackground }]}
            onPress={() => route.replace("/Dashboard")}
          >
            <Text style={[styles.buttonText, { color: colors.buttonText }]}>Continue</Text>
          </TouchableOpacity>

          {/* Switch User Button */}
          <TouchableOpacity
            style={[styles.button, { backgroundColor: "gray", marginTop: 12 }]}
            onPress={async () => {
              await account.deleteSession("current");
              await AsyncStorage.removeItem("session");
              setCurrentUser(null);
            }}
          >
            <Text style={[styles.buttonText, { color: "white" }]}>Log in as another user</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>

      {/* Footer */}
      <View style={[styles.footer, { paddingBottom: insets.bottom }]}>
        <Text style={[styles.footerText, { color: colors.footerText }]}>
          Powered by inovareun
        </Text>
      </View>
    </View>
  );
}

function AuthScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const insets = useSafeAreaInsets();
  const route = useRouter();

  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const colors = isDark ? darkColors : lightColors;

  const handleAuth = async () => {
    if (isLogin) {
      if (!email || !password) {
        Alert.alert("Error", "Please enter your email and password.");
        return;
      }
    } else {
      if (!name || !email || !password) {
        Alert.alert("Error", "Please fill in all fields.");
        return;
      }
    }

    setLoading(true);
    try {
      if (isLogin) {
        const session = await account.createEmailPasswordSession(email, password);
        await AsyncStorage.setItem("session", session.$id);
        Alert.alert("Success", "Logged in successfully");
        route.replace("/Dashboard");
      } else {
        const user = await account.create(ID.unique(), email, password, name);
        await account.createEmailPasswordSession(email, password);
        Alert.alert("Success", "Signed up successfully");
        route.replace("/Dashboard");
      }
    } catch (err) {
      Alert.alert("Error", err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor={colors.background}
      />

      <LinearGradient
        colors={isDark ? ["#0a0f18", "#1c2a42"] : ["#8a2be2", "#00bfff"]}
        style={[styles.headerBackground, { paddingTop: insets.top }]}
      >
        <Text style={[styles.headerTitle, { color: colors.headerTitle }]}>Secure Savers</Text>
        <Text style={[styles.headerSubtitle, { color: colors.headerSubtitle }]}>
          Financial freedom in a new dimension.
        </Text>
      </LinearGradient>

      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View
            style={[
              styles.card,
              { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder },
            ]}
          >
            <Text style={[styles.cardTitle, { color: colors.cardTitle }]}>
              {isLogin ? "LOG IN" : "SIGN UP"}
            </Text>

            <View style={styles.form}>
              {!isLogin && (
                <TextInput
                  placeholder="Name"
                  placeholderTextColor={colors.inputPlaceholder}
                  style={[
                    styles.input,
                    {
                      backgroundColor: colors.inputBackground,
                      borderColor: colors.inputBorder,
                      color: colors.inputText,
                    },
                  ]}
                  value={name}
                  onChangeText={setName}
                />
              )}

              <TextInput
                placeholder="Email"
                placeholderTextColor={colors.inputPlaceholder}
                style={[
                  styles.input,
                  {
                    backgroundColor: colors.inputBackground,
                    borderColor: colors.inputBorder,
                    color: colors.inputText,
                  },
                ]}
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />

              <TextInput
                placeholder="Password"
                placeholderTextColor={colors.inputPlaceholder}
                style={[
                  styles.input,
                  {
                    backgroundColor: colors.inputBackground,
                    borderColor: colors.inputBorder,
                    color: colors.inputText,
                  },
                ]}
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />
            </View>

            <TouchableOpacity
              style={[styles.button, { backgroundColor: colors.buttonBackground }]}
              onPress={handleAuth}
              disabled={loading}
              activeOpacity={0.7}
            >
              {loading ? (
                <ActivityIndicator size="small" color={colors.buttonText} />
              ) : (
                <Text style={[styles.buttonText, { color: colors.buttonText }]}>
                  {isLogin ? "LOGIN" : "CREATE ACCOUNT"}
                </Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setIsLogin(!isLogin)}
              style={styles.switchButton}
              activeOpacity={0.7}
            >
              <Text style={[styles.switchText, { color: colors.switchText }]}>
                {isLogin ? "DON'T HAVE AN ACCOUNT?" : "ALREADY HAVE AN ACCOUNT?"}
                <Text style={[styles.switchLink, { color: colors.switchLink }]}>
                  {isLogin ? " SIGN UP" : " LOG IN"}
                </Text>
              </Text>
            </TouchableOpacity>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>

      <View style={[styles.footer, { paddingBottom: insets.bottom }]}>
        <Text style={[styles.footerText, { color: colors.footerText }]}>
          Powered by inovareun
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerBackground: {
    height: 220,
    justifyContent: "center",
    alignItems: "center",
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    letterSpacing: 2,
    textTransform: "uppercase",
  },
  headerSubtitle: {
    fontSize: 14,
    textAlign: "center",
    marginTop: 8,
  },
  keyboardAvoidingView: { flex: 1, justifyContent: "center", paddingHorizontal: 20 },
  card: {
    borderRadius: 20,
    padding: 30,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 10,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 5,
    textTransform: "uppercase",
    letterSpacing: 1.5,
  },
  form: { marginBottom: 15 },
  input: {
    borderWidth: 1,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginVertical: 10,
    borderRadius: 12,
    fontSize: 16,
  },
  button: {
    paddingVertical: 16,
    borderRadius: 12,
    marginTop: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 18,
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  switchButton: { marginTop: 25, alignItems: "center" },
  switchText: { fontSize: 14, textTransform: "uppercase" },
  switchLink: { fontWeight: "bold", letterSpacing: 0.5 },
  footer: { paddingVertical: 2, alignItems: "center" },
  footerText: { fontSize: 12, letterSpacing: 1, opacity: 0.7 },
});
