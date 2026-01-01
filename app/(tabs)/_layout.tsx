import useSQLiteDB from "@/src/hooks/useSQLiteDB";
import useSQLiteTransactionDB from "@/src/hooks/useSQLiteTransactionDB";
import useTheme from "@/src/hooks/useTheme";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs, useFocusEffect } from "expo-router";

export default function TabsLayout() {
  const { colors } = useTheme();

  const { getAllTransactions } = useSQLiteTransactionDB();
  const { getAllCategories } = useSQLiteDB();

  useFocusEffect(() => {
    async function fetchData() {
      await Promise.all([getAllCategories(), getAllTransactions()]);
    }
    fetchData();
  });

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.textPrimary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: { height: 70, backgroundColor: colors.background },
        tabBarIconStyle: {
          flex: 1,
          width: "100%",
        },
        tabBarLabelStyle: { fontSize: 14 },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <Ionicons name="home" size={28} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="setting"
        options={{
          title: "Setting",
          tabBarIcon: ({ color }) => (
            <Ionicons name="settings-outline" size={28} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
