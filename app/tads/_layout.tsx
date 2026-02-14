import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { View, Platform } from "react-native";

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        // 1. กำหนดสีหลักของ Tab (สีตอนที่ถูกเลือก และ ไม่ถูกเลือก)
        tabBarActiveTintColor: "#0066CC", // สีฟ้าเข้มเมื่อเลือก
        tabBarInactiveTintColor: "#94A3B8", // สีเทาเมื่อไม่ได้เลือก
        
        // 2. ตกแต่งตัวแถบ Tab Bar ด้านล่าง
        tabBarStyle: {
          backgroundColor: "#ffffff",
          borderTopWidth: 0, // ลบเส้นขอบบนออกให้ดูคลีน
          height: Platform.OS === "ios" ? 85 : 60, // ปรับความสูงให้พอดี
          paddingBottom: Platform.OS === "ios" ? 30 : 10,
          // เพิ่มเงา (Shadow) ให้ดูลอยมีมิติ
          shadowColor: "#000",
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 5,
        },
        
        // 3. ตกแต่ง Header ด้านบน
        headerStyle: {
          backgroundColor: "#0066CC", // พื้นหลัง Header สีฟ้า
          shadowColor: "transparent", // ลบเงา Header
        },
        headerTintColor: "#fff", // ข้อความ Header สีขาว
        headerTitleStyle: {
          fontWeight: "bold",
        },
        tabBarLabelStyle: {
          fontSize: 12, // ขนาดตัวหนังสือใต้ไอคอน
          marginTop: -5,
        }
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "ค้นหาเที่ยวบิน",
          // ใช้ color ที่ส่งมาจาก props เพื่อให้สีเปลี่ยนตามสถานะ (เลือก/ไม่เลือก)
          tabBarIcon: ({ color, focused }) => (
            <Ionicons 
              name={focused ? "airplane" : "airplane-outline"} 
              size={26} 
              color={color} 
            />
          ),
        }}
      />

      {/* ผมแถม Tab ตัวอย่างให้อีกอัน เช่น "รายการจอง" */}
      <Tabs.Screen
        name="bookings" // ต้องมีไฟล์ bookings.tsx ในโฟลเดอร์เดียวกันด้วยนะครับ
        options={{
          title: "รายการจอง",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons 
              name={focused ? "ticket" : "ticket-outline"} 
              size={26} 
              color={color} 
            />
          ),
        }}
      />
    </Tabs>
  );
}