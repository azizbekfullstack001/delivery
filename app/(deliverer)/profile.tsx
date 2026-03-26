import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import {
          ActivityIndicator,
          Alert,
          Image,
          Pressable,
          ScrollView,
          StyleSheet,
          Text,
          TextInput,
          View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { supabase } from "../../services/supabase/client";

type ProfileData = {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  role: string;
  avatarUrl: string;
};

const DEFAULT_AVATAR =
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop";

export default function DelivererProfileScreen() {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [form, setForm] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editMode, setEditMode] = useState(false);

  const roleLabel = useMemo(() => {
    const role = form?.role || profile?.role;
    if (role === "deliverer") return "Yetkazib beruvchi";
    return "Mijoz";
  }, [form, profile]);

  const getProfile = async () => {
    try {
      setLoading(true);

      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      if (error) {
        Alert.alert("Xatolik", error.message);
        return;
      }

      if (!user) {
        Alert.alert("Xatolik", "Foydalanuvchi topilmadi");
        return;
      }

      const data: ProfileData = {
        fullName: user.user_metadata?.full_name || "Yetkazib beruvchi",
        email: user.email || "",
        phone: user.user_metadata?.phone || "",
        address: user.user_metadata?.address || "",
        role: user.user_metadata?.role || "deliverer",
        avatarUrl: user.user_metadata?.avatar_url || DEFAULT_AVATAR,
      };

      setProfile(data);
      setForm(data);
    } catch {
      Alert.alert("Xatolik", "Profil ma’lumotlarini olishda muammo bo‘ldi");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!form) return;

    if (!form.fullName.trim()) {
      Alert.alert("Xatolik", "Ism kiriting");
      return;
    }

    if (!form.phone.trim()) {
      Alert.alert("Xatolik", "Telefon kiriting");
      return;
    }

    try {
      setSaving(true);

      const { error } = await supabase.auth.updateUser({
        data: {
          full_name: form.fullName.trim(),
          phone: form.phone.trim(),
          address: form.address.trim(),
          role: "deliverer",
          avatar_url: form.avatarUrl,
        },
      });

      if (error) {
        Alert.alert("Xatolik", error.message);
        return;
      }

      setProfile({ ...form, role: "deliverer" });
      setForm({ ...form, role: "deliverer" });
      setEditMode(false);
      Alert.alert("Saqlandi", "Ma’lumotlar yangilandi");
    } catch {
      Alert.alert("Xatolik", "Saqlashda muammo bo‘ldi");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      Alert.alert("Xatolik", error.message);
      return;
    }

    router.replace("/(auth)/login");
  };

  useEffect(() => {
    getProfile();
  }, []);

  if (loading || !form) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.loaderWrap}>
          <ActivityIndicator size="large" color="#84CC16" />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.topBar}>
          <View>
            <Text style={styles.pageTitle}>Profil</Text>
            <Text style={styles.pageSub}>Yetkazib beruvchi ma’lumotlari</Text>
          </View>

          <Pressable style={styles.logoutIconBtn} onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={22} color="#EF4444" />
          </Pressable>
        </View>

        <View style={styles.heroCard}>
          <Image source={{ uri: form.avatarUrl || DEFAULT_AVATAR }} style={styles.avatar} />
          <Text style={styles.name}>{form.fullName}</Text>
          <Text style={styles.email}>{form.email}</Text>

          <View style={styles.roleBadge}>
            <MaterialCommunityIcons name="motorbike" size={16} color="#3F6212" />
            <Text style={styles.roleText}>{roleLabel}</Text>
          </View>
        </View>

        <View style={styles.infoCard}>
          <View style={styles.rowBetween}>
            <Text style={styles.sectionTitle}>Asosiy ma’lumotlar</Text>

            <Pressable
              onPress={() => {
                if (editMode && profile) setForm(profile);
                setEditMode(!editMode);
              }}
            >
              <Text style={styles.editText}>{editMode ? "Bekor qilish" : "Tahrirlash"}</Text>
            </Pressable>
          </View>

          <Text style={styles.label}>Ism</Text>
          <TextInput
            value={form.fullName}
            onChangeText={(v) => setForm({ ...form, fullName: v })}
            editable={editMode}
            style={[styles.input, !editMode && styles.disabledInput]}
          />

          <Text style={styles.label}>Email</Text>
          <TextInput
            value={form.email}
            editable={false}
            style={[styles.input, styles.disabledInput]}
          />

          <Text style={styles.label}>Telefon</Text>
          <TextInput
            value={form.phone}
            onChangeText={(v) => setForm({ ...form, phone: v })}
            editable={editMode}
            keyboardType="phone-pad"
            style={[styles.input, !editMode && styles.disabledInput]}
          />

          <Text style={styles.label}>Manzil</Text>
          <TextInput
            value={form.address}
            onChangeText={(v) => setForm({ ...form, address: v })}
            editable={editMode}
            style={[styles.input, !editMode && styles.disabledInput]}
          />

          <Text style={styles.label}>Rol</Text>
          <View style={styles.roleStaticBox}>
            <Text style={styles.roleStaticText}>{roleLabel}</Text>
          </View>

          {editMode && (
            <Pressable
              style={[styles.saveBtn, saving && { opacity: 0.7 }]}
              onPress={handleSave}
              disabled={saving}
            >
              <Text style={styles.saveBtnText}>
                {saving ? "Saqlanmoqda..." : "Saqlash"}
              </Text>
            </Pressable>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F3F4F6" },
  loaderWrap: { flex: 1, alignItems: "center", justifyContent: "center" },
  container: { padding: 18, paddingBottom: 120 },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  pageTitle: { fontSize: 28, fontWeight: "800", color: "#1F2937" },
  pageSub: { marginTop: 6, color: "#6B7280", fontSize: 14 },
  logoutIconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  heroCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    paddingVertical: 24,
    paddingHorizontal: 18,
    alignItems: "center",
    marginBottom: 16,
  },
  avatar: { width: 94, height: 94, borderRadius: 47, marginBottom: 14 },
  name: { fontSize: 22, fontWeight: "800", color: "#1F2937" },
  email: { marginTop: 6, color: "#6B7280", fontSize: 14 },
  roleBadge: {
    marginTop: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#ECFCCB",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  roleText: { color: "#3F6212", fontWeight: "700", fontSize: 13 },
  infoCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 18,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  sectionTitle: { fontSize: 17, fontWeight: "800", color: "#1F2937" },
  editText: { color: "#65A30D", fontWeight: "800", fontSize: 14 },
  label: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 14,
    marginBottom: 8,
    fontWeight: "700",
  },
  input: {
    height: 54,
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    paddingHorizontal: 16,
    fontSize: 15,
    color: "#111827",
    backgroundColor: "#FFFFFF",
  },
  disabledInput: {
    backgroundColor: "#F9FAFB",
    color: "#6B7280",
  },
  roleStaticBox: {
    height: 54,
    borderRadius: 16,
    paddingHorizontal: 16,
    backgroundColor: "#F9FAFB",
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
    justifyContent: "center",
  },
  roleStaticText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1F2937",
  },
  saveBtn: {
    height: 56,
    borderRadius: 18,
    backgroundColor: "#84CC16",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 22,
  },
  saveBtnText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
});