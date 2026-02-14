import { View, Text, TextInput, StyleSheet, Pressable, KeyboardAvoidingView, Platform, Alert } from "react-native"
import { useState } from "react"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { useRouter } from "expo-router"
import { Ionicons } from "@expo/vector-icons" // เรียกใช้ไอคอน

type Item = {
  id: string
  brand: string
  size: string
  status: string
}

export default function Add() {
  const [brand, setBrand] = useState("")
  const [size, setSize] = useState("")
  const router = useRouter()

  const saveData = async () => {
    if (!brand.trim() || !size.trim()) {
      Alert.alert("ข้อมูลไม่ครบ", "กรุณากรอกข้อมูลให้ครบทุกช่องครับ");
      return;
    }

    const newItem: Item = {
      id: Date.now().toString(),
      brand,
      size,
      status: "จองแล้ว", // เปลี่ยนสถานะเริ่มต้นให้ดูดีขึ้น
    }

    try {
      const oldData = await AsyncStorage.getItem("items")
      const items: Item[] = oldData ? JSON.parse(oldData) : []
      await AsyncStorage.setItem("items", JSON.stringify([...items, newItem]))

      // เคลียร์ค่า
      setBrand("")
      setSize("")

      // 👉 กลับหน้าแรก (ทำงานจริงแล้ว)
      router.back(); 
      
    } catch (error) {
      console.log("Error saving:", error);
    }
  }

  return (
    // KeyboardAvoidingView ช่วยดันหน้าจอขึ้นเมื่อคีย์บอร์ดบัง
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <View style={styles.header}>
        <Text style={styles.title}>เพิ่มเที่ยวบินใหม่ ✈️</Text>
        <Text style={styles.subtitle}>กรอกรายละเอียดการเดินทางของคุณ</Text>
      </View>

      <View style={styles.formCard}>
        {/* Input 1: Brand (สายการบิน) */}
        <Text style={styles.label}>สายการบิน / เที่ยวบิน</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="airplane-outline" size={20} color="#64748B" style={styles.icon} />
          <TextInput
            placeholder="เช่น Thai Airways, TG102"
            value={brand}
            onChangeText={setBrand}
            style={styles.input}
            placeholderTextColor="#94A3B8"
          />
        </View>

        {/* Input 2: Size (รายละเอียด/ที่นั่ง) */}
        <Text style={styles.label}>รายละเอียด / ที่นั่ง</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="grid-outline" size={20} color="#64748B" style={styles.icon} />
          <TextInput
            placeholder="เช่น Economy, 12A"
            value={size}
            onChangeText={setSize}
            style={styles.input}
            placeholderTextColor="#94A3B8"
          />
        </View>

        {/* ปุ่มบันทึก */}
        <Pressable 
            style={({ pressed }) => [
                styles.button, 
                pressed && styles.buttonPressed
            ]} 
            onPress={saveData}
        >
          <Text style={styles.buttonText}>ยืนยันการจอง</Text>
        </Pressable>
        
        {/* ปุ่มยกเลิก */}
         <Pressable style={styles.cancelButton} onPress={() => router.back()}>
          <Text style={styles.cancelText}>ยกเลิก</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 24, 
    backgroundColor: "#F1F5F9", // สีพื้นหลังเทาอ่อน สบายตา
    justifyContent: "center"
  },
  header: {
    marginBottom: 24,
    alignItems: "center"
  },
  title: { 
    fontSize: 28, 
    fontWeight: "800", 
    color: "#1E293B", 
    marginBottom: 8 
  },
  subtitle: {
    fontSize: 16,
    color: "#64748B"
  },
  formCard: {
    backgroundColor: "#fff",
    padding: 24,
    borderRadius: 20,
    // เงาให้นูนขึ้นมา
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#334155",
    marginBottom: 8,
    marginTop: 4
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 16,
    height: 50,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#1E293B",
  },
  button: {
    backgroundColor: "#2563EB", // สีน้ำเงินสดใส
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#2563EB",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  buttonPressed: {
    backgroundColor: "#1D4ED8",
    transform: [{ scale: 0.98 }]
  },
  buttonText: { 
    color: "#fff", 
    fontSize: 16, 
    fontWeight: "bold" 
  },
  cancelButton: {
    marginTop: 16,
    alignItems: "center",
    padding: 10
  },
  cancelText: {
    color: "#64748B",
    fontSize: 16,
    fontWeight: "500"
  }
})