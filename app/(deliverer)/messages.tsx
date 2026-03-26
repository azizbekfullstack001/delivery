import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function DelivererMessagesScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Xabarlar</Text>
        <Text style={styles.subtitle}>Bu bo‘limni keyin to‘ldiramiz</Text>

        <View style={styles.card}>
          <Text style={styles.cardText}>
            Bu yerda keyinchalik mijoz va deliverer orasidagi xabarlar bo‘ladi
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
  cardText: { color: "#4B5563", lineHeight: 20 },
});