import React from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const deliverers = [
  {
    id: 1,
    name: "Akmal Jo‘rayev",
    phone: "+998 90 123 45 67",
    transport: "Mototsikl",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Sardor Aliyev",
    phone: "+998 91 555 77 88",
    transport: "Skuter",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop",
  },
];

export default function DeliverersScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Yetkazib beruvchilar</Text>
        <Text style={styles.subtitle}>Aktiv yetkazib beruvchilar ro‘yxati</Text>

        {deliverers.map((item) => (
          <View key={item.id} style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.avatar} />

            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.phone}>{item.phone}</Text>
              <Text style={styles.transport}>{item.transport}</Text>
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
  title: { fontSize: 28, fontWeight: "800", color: "#1F2937" },
  subtitle: { marginTop: 6, marginBottom: 18, color: "#6B7280" },
  card: {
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
  name: { fontSize: 16, fontWeight: "800", color: "#1F2937" },
  phone: { marginTop: 6, color: "#6B7280" },
  transport: { marginTop: 6, color: "#84CC16", fontWeight: "700" },
});