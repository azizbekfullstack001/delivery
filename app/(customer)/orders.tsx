import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useMemo, useState } from "react";
import {
          ActivityIndicator,
          Alert,
          Modal,
          Pressable,
          ScrollView,
          StyleSheet,
          Text,
          TextInput,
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

export default function OrdersScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [orders, setOrders] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [market, setMarket] = useState("");
  const [note, setNote] = useState("");

  const [productName, setProductName] = useState("");
  const [productQuantity, setProductQuantity] = useState("");
  const [productPrice, setProductPrice] = useState("");

  const [draftItems, setDraftItems] = useState<OrderProduct[]>([]);

  const totalOrders = useMemo(() => orders.length, [orders]);

  const resetForm = () => {
    setMarket("");
    setNote("");
    setProductName("");
    setProductQuantity("");
    setProductPrice("");
    setDraftItems([]);
  };

  const fetchOrders = async () => {
    try {
      setLoading(true);

      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        Alert.alert("Xatolik", error.message);
        return;
      }

      setOrders((data || []) as OrderItem[]);
    } catch {
      Alert.alert("Xatolik", "Buyurtmalarni olishda muammo bo‘ldi");
    } finally {
      setLoading(false);
    }
  };

  const addDraftItem = () => {
    if (!productName.trim() || !productQuantity.trim() || !productPrice.trim()) {
      Alert.alert("Xatolik", "Mahsulot nomi, miqdori va narxini kiriting");
      return;
    }

    const newItem: OrderProduct = {
      name: productName.trim(),
      quantity: productQuantity.trim(),
      price: Number(productPrice),
    };

    setDraftItems((prev) => [...prev, newItem]);
    setProductName("");
    setProductQuantity("");
    setProductPrice("");
  };

  const removeDraftItem = (index: number) => {
    setDraftItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    if (!market.trim()) {
      Alert.alert("Xatolik", "Qaysi bozordan olinishi kerakligini kiriting");
      return;
    }

    if (draftItems.length === 0) {
      Alert.alert("Xatolik", "Kamida bitta mahsulot qo‘shing");
      return;
    }

    try {
      setSaving(true);

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        Alert.alert("Xatolik", "Foydalanuvchi topilmadi");
        return;
      }

      const { error } = await supabase.from("orders").insert({
        customer_id: user.id,
        customer_name: user.user_metadata?.full_name || user.email || "Mijoz",
        market: market.trim(),
        note: note.trim() || null,
        status: "pending",
        items: draftItems,
        product_name: draftItems[0]?.name || "Buyurtma",
        quantity: `${draftItems.length} ta mahsulot`,
        price: draftItems.reduce((sum, item) => sum + item.price, 0),
      });

      if (error) {
        Alert.alert("Xatolik", error.message);
        return;
      }

      resetForm();
      setModalVisible(false);
      fetchOrders();
    } catch {
      Alert.alert("Xatolik", "Buyurtma qo‘shishda muammo bo‘ldi");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (orderId: number) => {
    try {
      const { error } = await supabase.from("orders").delete().eq("id", orderId);

      if (error) {
        Alert.alert("Xatolik", error.message);
        return;
      }

      setOrders((prev) => prev.filter((item) => item.id !== orderId));
    } catch {
      Alert.alert("Xatolik", "Buyurtmani o‘chirishda muammo bo‘ldi");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const getStatusConfig = (item: OrderItem) => {
    switch (item.status) {
      case "accepted":
        return {
          label: item.deliverer_name
            ? `Qabul qilgan: ${item.deliverer_name}`
            : "Qabul qilindi",
          bg: "#DBEAFE",
          text: "#1D4ED8",
        };
      case "processing":
        return {
          label: "Jarayonda",
          bg: "#E0E7FF",
          text: "#4338CA",
        };
      case "buying":
        return {
          label: "Sotib olinyabdi",
          bg: "#FEF3C7",
          text: "#B45309",
        };
      case "delivering":
        return {
          label: "Yetkazib berilyabdi",
          bg: "#FCE7F3",
          text: "#BE185D",
        };
      case "completed":
        return {
          label: "Buyurtma yakunlandi",
          bg: "#DCFCE7",
          text: "#15803D",
        };
      default:
        return {
          label: "Aktiv buyurtma",
          bg: "#ECFCCB",
          text: "#3F6212",
        };
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.topRow}>
          <View>
            <Text style={styles.title}>Buyurtmalarim</Text>
            <Text style={styles.subtitle}>Jami buyurtmalar: {totalOrders}</Text>
          </View>

          <Pressable style={styles.addBtn} onPress={() => setModalVisible(true)}>
            <Ionicons name="add" size={20} color="#fff" />
            <Text style={styles.addBtnText}>Qo‘shish</Text>
          </Pressable>
        </View>

        {loading ? (
          <View style={styles.loaderWrap}>
            <ActivityIndicator size="large" color="#84CC16" />
          </View>
        ) : (
          orders.map((item) => {
            const statusConfig = getStatusConfig(item);
            const orderItems = item.items || [];

            return (
              <View key={item.id} style={styles.card}>
                <View style={styles.cardTop}>
                  <Text style={styles.orderName}>Buyurtma #{item.id}</Text>

                  {item.status === "pending" && !item.deliverer_id && (
                    <Pressable onPress={() => handleDelete(item.id)}>
                      <Ionicons name="trash-outline" size={20} color="#EF4444" />
                    </Pressable>
                  )}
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

                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Bozor:</Text>
                  <Text style={styles.infoValue}>{item.market}</Text>
                </View>

                {!!item.note && (
                  <View style={styles.noteBox}>
                    <Text style={styles.noteText}>{item.note}</Text>
                  </View>
                )}

                <View
                  style={[
                    styles.statusBadge,
                    { backgroundColor: statusConfig.bg },
                  ]}
                >
                  <Text style={[styles.statusText, { color: statusConfig.text }]}>
                    {statusConfig.label}
                  </Text>
                </View>
              </View>
            );
          })
        )}
      </ScrollView>

      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Buyurtma qo‘shish</Text>
              <Pressable onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color="#1F2937" />
              </Pressable>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.inputLabel}>Qaysi bozordan olinadi</Text>
              <TextInput
                value={market}
                onChangeText={setMarket}
                placeholder="Masalan: Chorsu bozori"
                style={styles.input}
              />

              <Text style={styles.inputLabel}>Mahsulot nomi</Text>
              <TextInput
                value={productName}
                onChangeText={setProductName}
                placeholder="Masalan: Olma"
                style={styles.input}
              />

              <Text style={styles.inputLabel}>Miqdori</Text>
              <TextInput
                value={productQuantity}
                onChangeText={setProductQuantity}
                placeholder="Masalan: 2 kg"
                style={styles.input}
              />

              <Text style={styles.inputLabel}>Narxi</Text>
              <TextInput
                value={productPrice}
                onChangeText={setProductPrice}
                placeholder="Masalan: 40000"
                keyboardType="numeric"
                style={styles.input}
              />

              <Pressable style={styles.smallAddBtn} onPress={addDraftItem}>
                <Text style={styles.smallAddBtnText}>Mahsulotni ro‘yxatga qo‘shish</Text>
              </Pressable>

              {draftItems.length > 0 && (
                <View style={styles.previewBox}>
                  <Text style={styles.previewTitle}>Yig‘ilgan mahsulotlar</Text>

                  {draftItems.map((item, index) => (
                    <View key={index} style={styles.previewItem}>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.previewName}>{item.name}</Text>
                        <Text style={styles.previewMeta}>
                          {item.quantity} • {item.price} so‘m
                        </Text>
                      </View>

                      <Pressable onPress={() => removeDraftItem(index)}>
                        <Ionicons name="trash-outline" size={18} color="#EF4444" />
                      </Pressable>
                    </View>
                  ))}
                </View>
              )}

              <Text style={styles.inputLabel}>Izoh</Text>
              <TextInput
                value={note}
                onChangeText={setNote}
                placeholder="Qo‘shimcha ma’lumot"
                multiline
                style={[styles.input, styles.textArea]}
              />

              <Pressable
                style={[styles.saveBtn, saving && { opacity: 0.7 }]}
                onPress={handleSave}
                disabled={saving}
              >
                <Text style={styles.saveBtnText}>
                  {saving ? "Saqlanmoqda..." : "Buyurtmani qo‘shish"}
                </Text>
              </Pressable>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F3F4F6" },
  container: { padding: 18, paddingBottom: 120 },
  loaderWrap: { marginTop: 40, alignItems: "center" },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },
  title: { fontSize: 28, fontWeight: "800", color: "#1F2937" },
  subtitle: { marginTop: 6, color: "#6B7280" },
  addBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#84CC16",
    paddingHorizontal: 14,
    height: 44,
    borderRadius: 14,
  },
  addBtnText: { marginLeft: 6, color: "#fff", fontWeight: "800" },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  orderName: {
    fontSize: 17,
    fontWeight: "800",
    color: "#1F2937",
    marginBottom: 12,
    flex: 1,
    marginRight: 8,
  },
  sectionMini: {
    fontSize: 13,
    fontWeight: "800",
    color: "#6B7280",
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
  infoRow: { flexDirection: "row", marginTop: 10 },
  infoLabel: { width: 70, color: "#6B7280", fontWeight: "600" },
  infoValue: { flex: 1, color: "#1F2937", fontWeight: "700" },
  noteBox: {
    marginTop: 10,
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 12,
  },
  noteText: { color: "#4B5563", lineHeight: 20 },
  statusBadge: {
    marginTop: 12,
    alignSelf: "flex-start",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "700",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "flex-end",
  },
  modalCard: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    padding: 18,
    maxHeight: "90%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  modalTitle: { fontSize: 20, fontWeight: "800", color: "#1F2937" },
  inputLabel: {
    fontSize: 13,
    color: "#6B7280",
    fontWeight: "700",
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    height: 54,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
    backgroundColor: "#F9FAFB",
    paddingHorizontal: 14,
    fontSize: 15,
    color: "#111827",
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
    paddingTop: 14,
  },
  smallAddBtn: {
    marginTop: 12,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#EAF7D5",
    alignItems: "center",
    justifyContent: "center",
  },
  smallAddBtnText: {
    color: "#3F6212",
    fontWeight: "800",
  },
  previewBox: {
    marginTop: 14,
    backgroundColor: "#F9FAFB",
    borderRadius: 16,
    padding: 12,
  },
  previewTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#1F2937",
    marginBottom: 10,
  },
  previewItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  previewName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1F2937",
  },
  previewMeta: {
    marginTop: 4,
    color: "#6B7280",
    fontSize: 12,
  },
  saveBtn: {
    marginTop: 20,
    height: 56,
    borderRadius: 18,
    backgroundColor: "#84CC16",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  saveBtnText: { color: "#FFFFFF", fontSize: 16, fontWeight: "800" },
});