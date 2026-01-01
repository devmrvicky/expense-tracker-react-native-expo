import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import useTheme from "../hooks/useTheme";

const EmptyTransaction = () => {
  const { colors } = useTheme();
  return (
    <View style={{ ...styles.container }}>
      <Ionicons name="reader-outline" size={50} color={colors.textMuted} />
      <Text style={{ color: colors.textMuted }}>
        No record in this month, Tap + to add new transaction
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 50,
    gap: 20,
  },
});

export default EmptyTransaction;
