import React from "react";
import { StyleSheet, Text, View } from "react-native";
import useTheme from "../hooks/useTheme";
import { ITransaction } from "../types/data";
import useSettingConfigStore from "../zustand/useSettingConfigStore";
import BalanceRow from "./BalanceRow";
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

  const currency = useSettingConfigStore((store) => store.currency);
  const currencyRate = useSettingConfigStore((store) => store.currencyRate);

  return (
    <CardView padding={20}>
      <View style={styles.cardHeader}>
        <Text style={{ fontSize: 16, color: colors.textSecondary }}>
          Total Balance
        </Text>
        <View style={{ ...styles.balanceRow }}>
          <Text
            style={{
              fontSize: 32,
              fontWeight: "bold",
              color: colors.textMuted,
            }}
          >
            {currency.symbol}
          </Text>
          <Text
            style={{
              fontSize: 32,
              fontWeight: "bold",
              color: colors.textPrimary,
            }}
          >
            {(incomeAmount - expenseAmount) * currencyRate}
          </Text>
        </View>
      </View>
      <View style={styles.cardBody}>
        <View style={styles.amountBody}>
          <Text style={{ color: colors.textSecondary, fontSize: 12 }}>
            Income
          </Text>
          <BalanceRow
            style={{ ...styles.balanceRow }}
            currency={currency}
            currencyRate={currencyRate}
            expenseAmount={incomeAmount}
            color={colors.income}
          />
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
          <BalanceRow
            style={{ ...styles.balanceRow, justifyContent: "flex-end" }}
            currency={currency}
            currencyRate={currencyRate}
            expenseAmount={expenseAmount}
            color={colors.expense}
          />
        </View>
      </View>
    </CardView>
  );
};

const styles = StyleSheet.create({
  cardHeader: {
    paddingBottom: 20,
  },
  balanceRow: {
    flexDirection: "row",
    gap: 5,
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
