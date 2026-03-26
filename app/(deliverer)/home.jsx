import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function DelivererHomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Yetkazib beruvchi paneli</Text>
        <Text style={styles.subtitle}>
          Yangi buyurtmalar va faol topshiriqlar shu yerda ko‘rinadi
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Faoliyat</Text>
          <Text style={styles.cardText}>
            Buyurtmalar bo‘limidan mijozlarning buyurtmalarini qabul qiling
          </Text>
        </View>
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
    padding: 16,
  },
  cardTitle: { fontSize: 16, fontWeight: "800", color: "#1F2937" },
  cardText: { marginTop: 8, color: "#6B7280", lineHeight: 20 },
});