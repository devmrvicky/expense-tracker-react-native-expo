import React from "react";
import { StyleSheet, Text, View } from "react-native";
import useTheme from "../hooks/useTheme";
import { ITransaction } from "../types/data";
import CardView from "./utils/CardView";

const ExpenseCard = ({
  id,
  amount,
  category,
  date,
  expenseType,
  title,
}: ITransaction) => {
  const { colors } = useTheme();
  return (
    <CardView padding={15}>
      <View style={styles.cardBody}>
        <View style={{ ...styles.icon, backgroundColor: category.color }}>
          {/* <Ionicons name="cafe-outline" size={24} color={"white"} /> */}
          <Text style={{ fontSize: 20 }}>{category.icon}</Text>
        </View>
        <View style={styles.title}>
          <Text
            style={{
              fontSize: 16,
              fontWeight: "medium",
              color: colors.textPrimary,
            }}
            numberOfLines={1}
          >
            {title ? title : "untitled"}
          </Text>
          <Text style={{ fontSize: 12, color: colors.textSecondary }}>
            {category.name}
          </Text>
        </View>
        <View>
          <Text
            style={{
              fontSize: 16,
              fontWeight: 400,
              color:
                expenseType === "expense" ? colors.expense : colors.success,
            }}
          >
            {expenseType === "expense" ? `- ${amount}` : `+ ${amount}`}
          </Text>
          <Text style={{ fontSize: 12, color: colors.textSecondary }}>
            {date.toTimeString()}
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
