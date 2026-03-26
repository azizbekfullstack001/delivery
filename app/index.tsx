import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
          Dimensions,
          Pressable,
          StyleSheet,
          Text,
          View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");
const CARD_WIDTH = Math.min(width - 28, 360);

export default function OnboardingScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.phoneFrame}>
          <View style={styles.content}>
            <Text style={styles.title}>
              Bozorlikingiz{"\n"}
              <Text style={styles.titleGreen}>Tez va Oson!</Text>
            </Text>

            <View style={styles.illustrationWrap}>
              <View style={styles.bgCircleOne} />
              <View style={styles.bgCircleTwo} />
              <View style={styles.bgCircleThree} />

              <View style={styles.groceryBag}>
                <Ionicons name="basket" size={30} color="#F59E0B" />
                <View style={styles.smallFruit} />
                <View style={styles.smallLeaf} />
              </View>

              <View style={styles.scooterCard}>
                <MaterialCommunityIcons
                  name="scooter"
                  size={92}
                  color="#FACC15"
                />
              </View>

              <View style={styles.riderBadge}>
                <Ionicons name="person" size={34} color="#fff" />
              </View>

              <View style={styles.deliveryBox}>
                <MaterialCommunityIcons
                  name="package-variant-closed"
                  size={28}
                  color="#fff"
                />
              </View>
            </View>

            <Text style={styles.bottomTitle}>
              Bozorlikingiz{"\n"}
              <Text style={styles.bottomTitleGreen}>Tez va Oson!</Text>
            </Text>

            <Text style={styles.subtitle}>
              Mahsulotlaringizni buyurtma qiling,{"\n"}
              biz yetkazib beramiz!
            </Text>

            <Pressable
              onPress={() => router.push("/(auth)/login")}
              style={styles.button}
            >
              <Text style={styles.buttonText}>Keling boshlaymiz</Text>
              <View style={styles.buttonIconWrap}>
                <Ionicons name="chevron-forward" size={18} color="#111827" />
              </View>
            </Pressable>
          </View>

          <View style={styles.homeIndicator} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#ECECEF",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 14,
  },
  phoneFrame: {
    width: CARD_WIDTH,
    minHeight: 720,
    backgroundColor: "#FAFAF8",
    borderRadius: 32,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
  content: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 22,
    paddingBottom: 24,
  },
  title: {
    fontSize: 34,
    lineHeight: 40,
    fontWeight: "800",
    color: "#1F2937",
    textAlign: "center",
    marginTop: 18,
  },
  titleGreen: {
    color: "#65A30D",
  },
  illustrationWrap: {
    width: "100%",
    height: 300,
    marginTop: 18,
    marginBottom: 18,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  bgCircleOne: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#EEF6DE",
    top: 40,
  },
  bgCircleTwo: {
    position: "absolute",
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#F1F5E9",
    left: 10,
    top: 110,
  },
  bgCircleThree: {
    position: "absolute",
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#E6EFD5",
    right: 28,
    top: 72,
  },
  scooterCard: {
    position: "absolute",
    bottom: 52,
    alignItems: "center",
    justifyContent: "center",
  },
  riderBadge: {
    position: "absolute",
    top: 54,
    right: 84,
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#84CC16",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 4,
    borderColor: "#E8F3CF",
  },
  groceryBag: {
    position: "absolute",
    left: 68,
    top: 90,
    width: 78,
    height: 78,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  smallFruit: {
    position: "absolute",
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#F97316",
    top: 18,
    right: 16,
  },
  smallLeaf: {
    position: "absolute",
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#22C55E",
    top: 14,
    right: 8,
  },
  deliveryBox: {
    position: "absolute",
    right: 64,
    bottom: 92,
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: "#65A30D",
    alignItems: "center",
    justifyContent: "center",
  },
  bottomTitle: {
    fontSize: 32,
    lineHeight: 38,
    fontWeight: "800",
    color: "#1F2937",
    textAlign: "center",
    marginTop: 2,
  },
  bottomTitleGreen: {
    color: "#65A30D",
  },
  subtitle: {
    marginTop: 14,
    fontSize: 15,
    lineHeight: 22,
    color: "#6B7280",
    textAlign: "center",
  },
  button: {
    marginTop: 28,
    width: "100%",
    height: 58,
    borderRadius: 18,
    backgroundColor: "#FACC15",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  buttonText: {
    fontSize: 17,
    fontWeight: "800",
    color: "#1F2937",
  },
  buttonIconWrap: {
    position: "absolute",
    right: 18,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.45)",
    alignItems: "center",
    justifyContent: "center",
  },
  homeIndicator: {
    alignSelf: "center",
    width: 128,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#111827",
    opacity: 0.85,
    marginBottom: 10,
  },
});