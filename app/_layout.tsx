import { ThemeProvider } from "@/src/context/ThemeContext";
import { Stack } from "expo-router";
import { SQLiteProvider } from "expo-sqlite";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";
import { migrateDbIfNeeded } from "./../src/database/migrations";

export default function RootLayout() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <GestureHandlerRootView>
        <SQLiteProvider databaseName="app.db" onInit={migrateDbIfNeeded}>
          <ThemeProvider>
            <Stack>
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
              <Stack.Screen
                name="newTransaction"
                options={{
                  headerShown: false,
                  animation: "slide_from_right",
                }}
              />
            </Stack>
          </ThemeProvider>
        </SQLiteProvider>
      </GestureHandlerRootView>
    </SafeAreaView>
  );
}
