import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { supabase } from "../../services/supabase/client";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [secure, setSecure] = useState(true);
  const [loading, setLoading] = useState(false);

  const isValidEmail = (value: string) => /\S+@\S+\.\S+/.test(value);

  const handleLogin = async () => {
    const cleanedEmail = email.trim().toLowerCase();

    if (!cleanedEmail) {
      Alert.alert("Xatolik", "Email kiriting");
      return;
    }

    if (!isValidEmail(cleanedEmail)) {
      Alert.alert("Xatolik", "Email noto‘g‘ri");
      return;
    }

    if (!password.trim()) {
      Alert.alert("Xatolik", "Parol kiriting");
      return;
    }

    try {
      setLoading(true);

      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanedEmail,
        password,
      });

      if (error) {
        Alert.alert("Xatolik", error.message);
        return;
      }

      const role = data.user?.user_metadata?.role;

      if (role === "deliverer") {
        router.replace("/(deliverer)/home");
        return;
      }

      router.replace("/(customer)/home");
    } catch {
      Alert.alert("Xatolik", "Kirishda muammo bo‘ldi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.container}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="chevron-back" size={22} color="#1F2937" />
          </Pressable>

          <View style={styles.header}>
            <Text style={styles.title}>Kirish</Text>
            <Text style={styles.subtitle}>
              Email va parolingiz bilan tizimga kiring
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="example@mail.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              style={styles.input}
            />

            <Text style={[styles.label, { marginTop: 16 }]}>Parol</Text>
            <View style={styles.passwordWrap}>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Parolni kiriting"
                secureTextEntry={secure}
                autoCapitalize="none"
                autoCorrect={false}
                style={styles.passwordInput}
              />
              <Pressable onPress={() => setSecure(!secure)}>
                <Ionicons
                  name={secure ? "eye-off-outline" : "eye-outline"}
                  size={22}
                  color="#6B7280"
                />
              </Pressable>
            </View>

            <Pressable
              onPress={handleLogin}
              disabled={loading}
              style={[styles.button, loading && { opacity: 0.7 }]}
            >
              <Text style={styles.buttonText}>
                {loading ? "Yuklanmoqda..." : "Kirish"}
              </Text>
            </Pressable>

            <View style={styles.footerRow}>
              <Text style={styles.footerText}>Akkaunt yo‘qmi?</Text>
              <Pressable onPress={() => router.push("/(auth)/register")}>
                <Text style={styles.footerLink}> Ro‘yxatdan o‘tish</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F3F4F6" },
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 8, paddingBottom: 20 },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  header: { marginTop: 28, marginBottom: 28 },
  title: { fontSize: 32, fontWeight: "800", color: "#1F2937" },
  subtitle: { marginTop: 10, fontSize: 15, lineHeight: 22, color: "#6B7280" },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 18,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  label: { fontSize: 14, fontWeight: "700", color: "#374151", marginBottom: 10 },
  input: {
    height: 58,
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    paddingHorizontal: 16,
    fontSize: 16,
    color: "#111827",
    backgroundColor: "#F9FAFB",
  },
  passwordWrap: {
    height: 58,
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    paddingHorizontal: 16,
    backgroundColor: "#F9FAFB",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  passwordInput: {
    flex: 1,
    fontSize: 16,
    color: "#111827",
    marginRight: 12,
  },
  button: {
    height: 58,
    borderRadius: 18,
    backgroundColor: "#FACC15",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 24,
  },
  buttonText: { fontSize: 17, fontWeight: "800", color: "#111827" },
  footerRow: { marginTop: 18, flexDirection: "row", justifyContent: "center" },
  footerText: { color: "#6B7280", fontSize: 14 },
  footerLink: { color: "#65A30D", fontSize: 14, fontWeight: "700" },
});