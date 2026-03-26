import { Text, View } from "react-native";

export default function CartScreen() {
  return (
    <View style={{ flex: 1, padding: 24, paddingTop: 70 }}>
      <Text style={{ fontSize: 26, fontWeight: "700", marginBottom: 16 }}>
        Savat
      </Text>

      <View
        style={{
          backgroundColor: "#f3f4f6",
          borderRadius: 16,
          padding: 16,
          marginBottom: 12,
        }}
      >
        <Text style={{ fontSize: 18, fontWeight: "600" }}>Olma</Text>
        <Text style={{ color: "#666", marginTop: 4 }}>2 kg</Text>
      </View>

      <Text style={{ fontSize: 18, fontWeight: "700", marginTop: 12 }}>
        Jami: 40 000 so‘m
      </Text>
    </View>
  );
}