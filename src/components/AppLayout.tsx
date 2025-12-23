import React from "react";
import { View } from "react-native";
import useTheme from "../hooks/useTheme";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { colors } = useTheme();
  return (
    <View style={{ flex: 1 }}>
      <View style={{ flex: 1, backgroundColor: colors.primaryDark }}>
        {children}
      </View>
    </View>
  );
}
