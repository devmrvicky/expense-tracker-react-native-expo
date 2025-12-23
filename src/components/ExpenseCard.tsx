import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import useTheme from "../hooks/useTheme";
import CardView from "./utils/CardView";

const ExpenseCard = () => {
  const { colors } = useTheme();
  return (
    <CardView padding={15}>
      <View style={styles.cardBody}>
        <View style={{ ...styles.icon, backgroundColor: colors.success }}>
          <Ionicons name="cafe-outline" size={24} color={"white"} />
        </View>
        <View style={styles.title}>
          <Text
            style={{
              fontSize: 16,
              fontWeight: "medium",
              color: colors.textPrimary,
            }}
          >
            Salary
          </Text>
          <Text style={{ fontSize: 12, color: colors.textSecondary }}>
            incom
          </Text>
        </View>
        <View>
          <Text
            style={{ fontSize: 16, fontWeight: 400, color: colors.success }}
          >
            +$9990000.00
          </Text>
          <Text style={{ fontSize: 12, color: colors.textSecondary }}>
            May 22, 2025
          </Text>
        </View>
      </View>
    </CardView>
  );
};

const styles = StyleSheet.create({
  cardBody: {
    flexDirection: "row",
    alignItems: "center",
  },
  icon: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 100,
  },
  title: {
    flex: 1,
    paddingLeft: 10,
  },
});
export default ExpenseCard;
