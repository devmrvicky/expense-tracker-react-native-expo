import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import useTheme from "../hooks/useTheme";
import { ICategory } from "../types/data";

const ExpensTypeBtn = ({
  selectedCategory,
  expenseType,
  activeExpenseType,
  setActiveExpenseType,
}: {
  selectedCategory: ICategory | null;
  expenseType: "expense" | "income";
  activeExpenseType: "expense" | "income";
  setActiveExpenseType: React.Dispatch<
    React.SetStateAction<"expense" | "income">
  >;
}) => {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={() => setActiveExpenseType(expenseType)}
      style={{
        ...styles.expenseType,
        backgroundColor:
          expenseType === activeExpenseType ? colors.primary : colors.card,
        borderColor: colors.border,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
        <View
          style={{
            ...styles.expenseIcon,
            backgroundColor:
              expenseType === "expense" ? colors.expense : colors.income,
          }}
        >
          <Ionicons
            name="arrow-up-outline"
            size={16}
            color={"white"}
            style={{
              transform: [
                { rotate: expenseType === "expense" ? "180deg" : "0deg" },
              ],
            }}
          />
        </View>

        <Text
          style={{
            color:
              expenseType === activeExpenseType
                ? colors.textOnPrimary
                : colors.textSecondary,
          }}
        >
          {expenseType}
        </Text>
      </View>
      {selectedCategory && expenseType === activeExpenseType && (
        <Text
          style={{
            color:
              expenseType === activeExpenseType
                ? colors.textOnPrimary
                : colors.textSecondary,
            fontSize: 12,
          }}
        >
          {selectedCategory.icon} {selectedCategory.name}
        </Text>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  expenseType: {
    // flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    borderWidth: 1,
    borderRadius: 100,
    height: 50,
  },
  expenseIcon: {
    width: 20,
    height: 20,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 100,
  },
});

export default ExpensTypeBtn;
