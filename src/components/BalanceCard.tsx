import React from "react";
import { StyleSheet, Text, View } from "react-native";
import useTheme from "../hooks/useTheme";
import { ITransaction } from "../types/data";
import CardView from "./utils/CardView";

const getSumOfAmount = (
  transactions: ITransaction[],
  expenseType: "income" | "expense"
) =>
  transactions
    .filter((t) => t.expenseType === expenseType)
    .map((t) => t.amount)
    .reduce((c, a, i) => c + a, 0);

const BalanceCard = ({ transactions }: { transactions: ITransaction[] }) => {
  const { colors } = useTheme();
  const incomeAmount = getSumOfAmount(transactions, "income");
  const expenseAmount = getSumOfAmount(transactions, "expense");

  return (
    <CardView padding={20}>
      <View style={styles.cardHeader}>
        <Text style={{ fontSize: 16, color: colors.textSecondary }}>
          Total Balance
        </Text>
        <Text
          style={{
            fontSize: 32,
            fontWeight: "bold",
            color: colors.textPrimary,
          }}
        >
          {incomeAmount - expenseAmount}
        </Text>
      </View>
      <View style={styles.cardBody}>
        <View style={styles.amountBody}>
          <Text style={{ color: colors.textSecondary, fontSize: 12 }}>
            Income
          </Text>
          <Text style={{ color: colors.income, fontSize: 16 }}>
            {incomeAmount}
          </Text>
        </View>
        <View style={{ width: 1, backgroundColor: colors.divider }} />
        <View style={{ ...styles.amountBody }}>
          <Text
            style={{
              color: colors.textSecondary,
              fontSize: 12,
              ...styles.expenseAmount,
            }}
          >
            Expense
          </Text>
          <Text
            style={{
              color: colors.expense,
              fontSize: 16,
              ...styles.expenseAmount,
            }}
          >
            {expenseAmount}
          </Text>
        </View>
      </View>
    </CardView>
  );
};

const styles = StyleSheet.create({
  cardHeader: {
    paddingBottom: 20,
  },
  cardBody: {
    // flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  amountBody: {
    justifyContent: "space-between",
    flex: 1,
    paddingHorizontal: 10,
    // alignItems: "center",
  },
  expenseAmount: {
    textAlign: "right",
    // flex: 1,
  },
});

export default BalanceCard;
