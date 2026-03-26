import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { supabase } from "../../services/supabase/client";

type UserRole = "customer" | "deliverer";

export default function RegisterScreen() {
  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<UserRole>("customer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [secure, setSecure] = useState(true);
  const [loading, setLoading] = useState(false);

  const isValidEmail = (value: string) => /\S+@\S+\.\S+/.test(value);

  const handleRegister = async () => {
    const cleanedFullName = fullName.trim();
    const cleanedAddress = address.trim();
    const cleanedPhone = phone.trim();
    const cleanedEmail = email.trim().toLowerCase();

    if (!cleanedFullName) {
      Alert.alert("Xatolik", "Ism familiyangizni kiriting");
      return;
    }

    if (!cleanedAddress) {
      Alert.alert("Xatolik", "Manzilni kiriting");
      return;
    }

    if (!cleanedPhone) {
      Alert.alert("Xatolik", "Telefon raqamni kiriting");
      return;
    }

    if (!cleanedEmail) {
      Alert.alert("Xatolik", "Email kiriting");
      return;
    }

    if (!isValidEmail(cleanedEmail)) {
      Alert.alert("Xatolik", "Email noto‘g‘ri");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Xatolik", "Parol kamida 6 ta belgidan iborat bo‘lsin");
      return;
    }

    try {
      setLoading(true);

      const { data, error } = await supabase.auth.signUp({
        email: cleanedEmail,
        password,
        options: {
          data: {
            full_name: cleanedFullName,
            address: cleanedAddress,
            phone: cleanedPhone,
            role,
            avatar_url: "",
          },
        },
      });

      if (error) {
        Alert.alert("Xatolik", error.message);
        return;
      }

      if (data.user && !data.session) {
        Alert.alert(
          "Ro‘yxatdan o‘tish yakunlandi",
          "Emailingizga tasdiqlash xabari yuborilgan bo‘lishi mumkin. Tasdiqlab, keyin tizimga kiring."
        );
      } else {
        Alert.alert("Muvaffaqiyatli", "Ro‘yxatdan o‘tish yakunlandi");
      }

      router.replace("/(auth)/login");
    } catch {
      Alert.alert("Xatolik", "Ro‘yxatdan o‘tishda muammo bo‘ldi");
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
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Pressable
            onPress={() => router.replace("/(auth)/login")}
            style={styles.backButton}
          >
            <Ionicons name="chevron-back" size={22} color="#1F2937" />
          </Pressable>

          <View style={styles.header}>
            <Text style={styles.title}>Ro‘yxatdan o‘tish</Text>
            <Text style={styles.subtitle}>
              Ma’lumotlaringizni kiriting va akkaunt yarating
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>Ism familiya</Text>
            <TextInput
              value={fullName}
              onChangeText={setFullName}
              placeholder="Masalan: Abdulla Karimov"
              style={styles.input}
            />

            <Text style={[styles.label, { marginTop: 16 }]}>Telefon raqam</Text>
            <TextInput
              value={phone}
              onChangeText={setPhone}
              placeholder="+998 90 123 45 67"
              keyboardType="phone-pad"
              style={styles.input}
            />

            <Text style={[styles.label, { marginTop: 16 }]}>Manzil</Text>
            <TextInput
              value={address}
              onChangeText={setAddress}
              placeholder="Masalan: Yunusobod, 12-mavze"
              style={styles.input}
            />

            <Text style={[styles.label, { marginTop: 16 }]}>Rolni tanlang</Text>
            <View style={styles.roleRow}>
              <Pressable
                onPress={() => setRole("customer")}
                style={[
                  styles.roleCard,
                  role === "customer" && styles.roleCardActive,
                ]}
              >
                <Ionicons
                  name="person-outline"
                  size={22}
                  color={role === "customer" ? "#365314" : "#6B7280"}
                />
                <Text
                  style={[
                    styles.roleText,
                    role === "customer" && styles.roleTextActive,
                  ]}
                >
                  Mijoz
                </Text>
              </Pressable>

              <Pressable
                onPress={() => setRole("deliverer")}
                style={[
                  styles.roleCard,
                  role === "deliverer" && styles.roleCardActive,
                ]}
              >
                <Ionicons
                  name="bicycle-outline"
                  size={22}
                  color={role === "deliverer" ? "#365314" : "#6B7280"}
                />
                <Text
                  style={[
                    styles.roleText,
                    role === "deliverer" && styles.roleTextActive,
                  ]}
                >
                  Yetkazib beruvchi
                </Text>
              </Pressable>
            </View>

            <Text style={[styles.label, { marginTop: 16 }]}>Email</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="example@mail.com"
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.input}
            />

            <Text style={[styles.label, { marginTop: 16 }]}>Parol</Text>
            <View style={styles.passwordWrap}>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Kamida 6 ta belgi"
                secureTextEntry={secure}
                autoCapitalize="none"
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
              onPress={handleRegister}
              disabled={loading}
              style={[styles.button, loading && { opacity: 0.7 }]}
            >
              <Text style={styles.buttonText}>
                {loading ? "Yuklanmoqda..." : "Ro‘yxatdan o‘tish"}
              </Text>
            </Pressable>

            <View style={styles.footerRow}>
              <Text style={styles.footerText}>Akkauntingiz bormi?</Text>
              <Pressable onPress={() => router.replace("/(auth)/login")}>
                <Text style={styles.footerLink}> Kirish</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F3F4F6" },
  container: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 30 },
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
  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#374151",
    marginBottom: 10,
  },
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
  roleRow: {
    flexDirection: "row",
    gap: 12,
  },
  roleCard: {
    flex: 1,
    height: 64,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
    backgroundColor: "#F9FAFB",
    alignItems: "center",
    justifyContent: "center",
  },
  roleCardActive: {
    borderColor: "#84CC16",
    backgroundColor: "#ECFCCB",
  },
  roleText: {
    marginTop: 6,
    fontSize: 13,
    fontWeight: "700",
    color: "#6B7280",
  },
  roleTextActive: {
    color: "#365314",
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
  buttonText: {
    fontSize: 17,
    fontWeight: "800",
    color: "#111827",
  },
  footerRow: {
    marginTop: 18,
    flexDirection: "row",
    justifyContent: "center",
  },
  footerText: { color: "#6B7280", fontSize: 14 },
  footerLink: { color: "#65A30D", fontSize: 14, fontWeight: "700" },
});