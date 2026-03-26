import React, { useEffect, useState } from "react";
import {
          ActivityIndicator,
          Alert,
          Pressable,
          ScrollView,
          StyleSheet,
          Text,
          View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { supabase } from "../../services/supabase/client";

type OrderProduct = {
  name: string;
  quantity: string;
  price: number;
};

type OrderItem = {
  id: number;
  customer_id: string;
  customer_name: string | null;
  market: string;
  note: string | null;
  status: "pending" | "accepted" | "processing" | "buying" | "delivering" | "completed";
  deliverer_id: string | null;
  deliverer_name: string | null;
  created_at: string;
  items: OrderProduct[] | null;
};

export default function DelivererOrdersScreen() {
  const [orders, setOrders] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState<number | null>(null);
  const [currentUserId, setCurrentUserId] = useState("");
  const [errorText, setErrorText] = useState("");

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setErrorText("");

      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError) {
        setErrorText(sessionError.message);
        return;
      }

      if (!session?.user) {
        setErrorText("Sessiya topilmadi");
        return;
      }

      setCurrentUserId(session.user.id);

      const role = session.user.user_metadata?.role;

      if (role !== "deliverer") {
        setErrorText("Bu sahifa faqat yetkazib beruvchi uchun");
        return;
      }

      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        setErrorText(error.message);
        return;
      }

      setOrders((data || []) as OrderItem[]);
    } catch (error: any) {
      setErrorText(error?.message || "Noma’lum xato");
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (orderId: number) => {
    try {
      setProcessingId(orderId);

      const {
        data: { session },
      } = await supabase.auth.getSession();

      const user = session?.user;

      if (!user) {
        Alert.alert("Xatolik", "Foydalanuvchi topilmadi");
        return;
      }

      const delivererName =
        user.user_metadata?.full_name || user.email || "Yetkazib beruvchi";

      const { error } = await supabase
        .from("orders")
        .update({
          status: "accepted",
          deliverer_id: user.id,
          deliverer_name: delivererName,
        })
        .eq("id", orderId)
        .is("deliverer_id", null);

      if (error) {
        Alert.alert("Xatolik", error.message);
        return;
      }

      await fetchOrders();
    } catch (error: any) {
      Alert.alert("Xatolik", error?.message || "Qabul qilishda muammo bo‘ldi");
    } finally {
      setProcessingId(null);
    }
  };

  const handleStatusChange = async (item: OrderItem) => {
    try {
      setProcessingId(item.id);

      let nextStatus: OrderItem["status"] | null = null;

      if (item.status === "accepted") nextStatus = "processing";
      else if (item.status === "processing") nextStatus = "buying";
      else if (item.status === "buying") nextStatus = "delivering";
      else if (item.status === "delivering") nextStatus = "completed";

      if (!nextStatus) return;

      const { error } = await supabase
        .from("orders")
        .update({ status: nextStatus })
        .eq("id", item.id)
        .eq("deliverer_id", currentUserId);

      if (error) {
        Alert.alert("Xatolik", error.message);
        return;
      }

      await fetchOrders();
    } catch (error: any) {
      Alert.alert("Xatolik", error?.message || "Statusni yangilashda muammo bo‘ldi");
    } finally {
      setProcessingId(null);
    }
  };

  const getStatusConfig = (status: OrderItem["status"]) => {
    switch (status) {
      case "accepted":
        return {
          label: "Qabul qilindi",
          bg: "#DBEAFE",
          text: "#1D4ED8",
          action: "Jarayonda",
        };
      case "processing":
        return {
          label: "Jarayonda",
          bg: "#E0E7FF",
          text: "#4338CA",
          action: "Sotib olinyabdi",
        };
      case "buying":
        return {
          label: "Sotib olinyabdi",
          bg: "#FEF3C7",
          text: "#B45309",
          action: "Yetkazib berilyabdi",
        };
      case "delivering":
        return {
          label: "Yetkazib berilyabdi",
          bg: "#FCE7F3",
          text: "#BE185D",
          action: "Buyurtma yakunlandi",
        };
      case "completed":
        return {
          label: "Buyurtma yakunlandi",
          bg: "#DCFCE7",
          text: "#15803D",
          action: "",
        };
      default:
        return {
          label: "Aktiv buyurtma",
          bg: "#ECFCCB",
          text: "#3F6212",
          action: "Qabul qilish",
        };
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Mijoz buyurtmalari</Text>
        <Text style={styles.subtitle}>
          Barcha mijozlar qoldirgan buyurtmalar
        </Text>

        {loading ? (
          <View style={styles.loaderWrap}>
            <ActivityIndicator size="large" color="#84CC16" />
            <Text style={styles.loadingText}>Buyurtmalar yuklanmoqda...</Text>
          </View>
        ) : errorText ? (
          <View style={styles.errorCard}>
            <Text style={styles.errorTitle}>Xatolik</Text>
            <Text style={styles.errorText}>{errorText}</Text>

            <Pressable style={styles.retryBtn} onPress={fetchOrders}>
              <Text style={styles.retryBtnText}>Qayta urinish</Text>
            </Pressable>
          </View>
        ) : orders.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>Buyurtmalar topilmadi</Text>
            <Text style={styles.emptyText}>
              Hozircha mijozlardan buyurtmalar yo‘q
            </Text>
          </View>
        ) : (
          orders.map((item) => {
            const statusConfig = getStatusConfig(item.status);
            const isMine = item.deliverer_id === currentUserId;
            const notTaken = !item.deliverer_id;
            const orderItems = item.items || [];

            return (
              <View key={item.id} style={styles.card}>
                <View style={styles.cardHead}>
                  <Text style={styles.orderName}>Buyurtma #{item.id}</Text>

                  <View
                    style={[
                      styles.statusBadge,
                      { backgroundColor: statusConfig.bg },
                    ]}
                  >
                    <Text
                      style={[styles.statusText, { color: statusConfig.text }]}
                    >
                      {statusConfig.label}
                    </Text>
                  </View>
                </View>

                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Mijoz:</Text>
                  <Text style={styles.infoValue}>{item.customer_name || "—"}</Text>
                </View>

                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Bozor:</Text>
                  <Text style={styles.infoValue}>{item.market}</Text>
                </View>

                <Text style={styles.sectionMini}>Mahsulotlar</Text>

                {orderItems.map((product, index) => (
                  <View key={index} style={styles.productRow}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.productName}>{product.name}</Text>
                      <Text style={styles.productMeta}>{product.quantity}</Text>
                    </View>
                    <Text style={styles.productPrice}>{product.price} so‘m</Text>
                  </View>
                ))}

                {!!item.note && (
                  <View style={styles.noteBox}>
                    <Text style={styles.noteText}>{item.note}</Text>
                  </View>
                )}

                {item.deliverer_name ? (
                  <Text style={styles.delivererText}>
                    Yetkazib beruvchi: {item.deliverer_name}
                  </Text>
                ) : null}

                {notTaken ? (
                  <Pressable
                    style={[
                      styles.actionBtn,
                      processingId === item.id && { opacity: 0.7 },
                    ]}
                    onPress={() => handleAccept(item.id)}
                    disabled={processingId === item.id}
                  >
                    <Text style={styles.actionBtnText}>
                      {processingId === item.id
                        ? "Qabul qilinmoqda..."
                        : "Qabul qilish"}
                    </Text>
                  </Pressable>
                ) : isMine && item.status !== "completed" ? (
                  <Pressable
                    style={[
                      styles.actionBtn,
                      processingId === item.id && { opacity: 0.7 },
                    ]}
                    onPress={() => handleStatusChange(item)}
                    disabled={processingId === item.id}
                  >
                    <Text style={styles.actionBtnText}>
                      {processingId === item.id
                        ? "Yangilanmoqda..."
                        : statusConfig.action}
                    </Text>
                  </Pressable>
                ) : item.status === "completed" ? (
                  <View style={styles.doneBox}>
                    <Text style={styles.doneText}>Buyurtma yakunlangan</Text>
                  </View>
                ) : null}
              </View>
            );
          })
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F3F4F6" },
  container: { padding: 18, paddingBottom: 120 },
  loaderWrap: { marginTop: 50, alignItems: "center" },
  loadingText: { marginTop: 12, color: "#6B7280", fontSize: 14 },

  errorCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
    marginTop: 20,
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#DC2626",
    marginBottom: 8,
  },
  errorText: {
    color: "#4B5563",
    lineHeight: 20,
  },
  retryBtn: {
    marginTop: 16,
    height: 46,
    borderRadius: 14,
    backgroundColor: "#84CC16",
    alignItems: "center",
    justifyContent: "center",
  },
  retryBtnText: {
    color: "#FFFFFF",
    fontWeight: "800",
  },

  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
    marginTop: 20,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#1F2937",
  },
  emptyText: {
    marginTop: 8,
    color: "#6B7280",
    lineHeight: 20,
  },

  title: { fontSize: 28, fontWeight: "800", color: "#1F2937" },
  subtitle: { marginTop: 6, marginBottom: 18, color: "#6B7280" },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
  },
  cardHead: {
    marginBottom: 12,
  },
  orderName: {
    fontSize: 17,
    fontWeight: "800",
    color: "#1F2937",
    marginBottom: 10,
  },
  statusBadge: {
    alignSelf: "flex-start",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "800",
  },
  infoRow: { flexDirection: "row", marginBottom: 6 },
  infoLabel: { width: 70, color: "#6B7280", fontWeight: "600" },
  infoValue: { flex: 1, color: "#1F2937", fontWeight: "700" },

  sectionMini: {
    fontSize: 13,
    fontWeight: "800",
    color: "#6B7280",
    marginTop: 10,
    marginBottom: 8,
  },
  productRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  productName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1F2937",
  },
  productMeta: {
    marginTop: 4,
    color: "#6B7280",
    fontSize: 13,
  },
  productPrice: {
    color: "#84CC16",
    fontWeight: "800",
  },

  noteBox: {
    marginTop: 10,
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 12,
  },
  noteText: { color: "#4B5563", lineHeight: 20 },
  delivererText: {
    marginTop: 10,
    color: "#6B7280",
    fontWeight: "700",
  },
  actionBtn: {
    marginTop: 14,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#84CC16",
    alignItems: "center",
    justifyContent: "center",
  },
  actionBtnText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 14,
  },
  doneBox: {
    marginTop: 14,
    backgroundColor: "#F0FDF4",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
  },
  doneText: {
    color: "#15803D",
    fontWeight: "800",
  },
});