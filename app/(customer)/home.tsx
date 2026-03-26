import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const markets = [
  { id: 1, name: "Chorsu bozori", address: "Toshkent shahri" },
  { id: 2, name: "Qo‘yliq bozori", address: "Yashnobod tumani" },
  { id: 3, name: "Mirobod bozori", address: "Mirobod tumani" },
];

const deliverers = [
  {
    id: 1,
    name: "Akmal Jo‘rayev",
    phone: "+998 90 123 45 67",
    status: "Aktiv",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Sardor Aliyev",
    phone: "+998 91 555 77 88",
    status: "Aktiv",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop",
  },
];

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.brand}>Yetkaz Market</Text>
        <Text style={styles.title}>Asosiy sahifa</Text>

        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={18} color="#9CA3AF" />
          <TextInput
            placeholder="Bozor yoki yetkazib beruvchi qidiring"
            placeholderTextColor="#9CA3AF"
            style={styles.searchInput}
          />
        </View>

        <View style={styles.banner}>
          <View style={{ flex: 1 }}>
            <Text style={styles.bannerTitle}>Tez buyurtma xizmati</Text>
            <Text style={styles.bannerSub}>
              Mahsulotlarni yozing, biz sizga yetkazib beruvchini topamiz
            </Text>
          </View>

          <View style={styles.bannerIcon}>
            <MaterialCommunityIcons
              name="basket-fill"
              size={30}
              color="#84CC16"
            />
          </View>
        </View>

        <Text style={styles.sectionTitle}>Bozorlar ro‘yxati</Text>

        {markets.map((item) => (
          <View key={item.id} style={styles.marketCard}>
            <View style={styles.marketIcon}>
              <Ionicons name="storefront-outline" size={22} color="#F59E0B" />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.marketName}>{item.name}</Text>
              <Text style={styles.marketAddress}>{item.address}</Text>
            </View>
          </View>
        ))}

        <Text style={styles.sectionTitle}>Aktiv yetkazib beruvchilar</Text>

        {deliverers.map((item) => (
          <View key={item.id} style={styles.delivererCard}>
            <Image source={{ uri: item.image }} style={styles.avatar} />

            <View style={{ flex: 1 }}>
              <Text style={styles.delivererName}>{item.name}</Text>
              <Text style={styles.delivererPhone}>{item.phone}</Text>

              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>{item.status}</Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F3F4F6" },
  container: { padding: 18, paddingBottom: 120 },
  brand: { fontSize: 20, fontWeight: "800", color: "#84CC16" },
  title: {
    marginTop: 8,
    fontSize: 28,
    fontWeight: "800",
    color: "#1F2937",
    marginBottom: 16,
  },
  searchBox: {
    height: 54,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    color: "#111827",
    fontSize: 15,
  },
  banner: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  bannerTitle: { fontSize: 17, fontWeight: "800", color: "#1F2937" },
  bannerSub: { marginTop: 6, color: "#6B7280", lineHeight: 20 },
  bannerIcon: {
    width: 72,
    height: 72,
    borderRadius: 18,
    backgroundColor: "#F2FCE7",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#1F2937",
    marginBottom: 12,
    marginTop: 4,
  },
  marketCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 14,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  marketIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: "#FFF7D6",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  marketName: {
    fontSize: 16,
    fontWeight: "800",
    color: "#1F2937",
  },
  marketAddress: {
    marginTop: 6,
    color: "#6B7280",
    fontSize: 14,
  },
  delivererCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 14,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 66,
    height: 66,
    borderRadius: 33,
    marginRight: 12,
  },
  delivererName: {
    fontSize: 16,
    fontWeight: "800",
    color: "#1F2937",
  },
  delivererPhone: {
    marginTop: 6,
    color: "#6B7280",
    fontSize: 14,
  },
  statusBadge: {
    marginTop: 10,
    alignSelf: "flex-start",
    backgroundColor: "#ECFCCB",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  statusText: {
    color: "#3F6212",
    fontSize: 12,
    fontWeight: "700",
  },
});