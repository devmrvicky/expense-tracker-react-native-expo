import { StyleProp, StyleSheet, Text, View, ViewStyle } from "react-native";

interface BalanceRowProps {
  currency: { symbol: string };
  currencyRate: number;
  expenseAmount: number;
  color: string;
  style?: StyleProp<ViewStyle>;
  expenseType?: "income" | "expense";
}

const BalanceRow = ({
  currency,
  currencyRate,
  expenseAmount,
  color,
  style,
  expenseType,
}: BalanceRowProps) => {
  return (
    <View style={style}>
      {expenseType && (
        <Text
          style={{
            fontSize: 16,
            fontWeight: "bold",
            color,
          }}
        >
          {expenseType === "expense" ? "-" : "+"}
        </Text>
      )}
      <Text
        style={{
          fontSize: 16,
          fontWeight: "bold",
          color,
        }}
      >
        {currency.symbol}
      </Text>

      <Text
        style={{
          color,
          fontSize: 16,
          ...styles.expenseAmount,
        }}
      >
        {expenseAmount * currencyRate}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  balanceRow: {
    flexDirection: "row",
    gap: 10,
  },
  expenseAmount: {
    textAlign: "right",
    // flex: 1,
  },
});

export default BalanceRow;
