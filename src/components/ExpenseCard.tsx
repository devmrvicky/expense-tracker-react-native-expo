import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import useTheme from "../hooks/useTheme";
import { ITransaction } from "../types/data";
import useCategoriesStore from "../zustand/useCategoriesStore";
import useSettingConfigStore from "../zustand/useSettingConfigStore";
import BalanceRow from "./BalanceRow";
import CardView from "./utils/CardView";

interface ExpenseCardProps extends ITransaction {
  handleLongPressOnTransaction: (id: string) => void;
  selectedItemIds: string[];
  optionsVisible: boolean;
  setOptionsVisible: React.Dispatch<React.SetStateAction<boolean>>;
  setSelectedItemIds: React.Dispatch<React.SetStateAction<string[]>>;
}

const ExpenseCard = ({
  id,
  amount,
  categoryId,
  createdAt,
  expenseType,
  title,
  handleLongPressOnTransaction,
  selectedItemIds,
  optionsVisible,
  setOptionsVisible,
  setSelectedItemIds,
}: ExpenseCardProps) => {
  const { colors } = useTheme();
  const categories = useCategoriesStore((store) => store.categories);
  const category = categories.find((category) => category.id === categoryId);
  const date = new Date(createdAt);

  const currency = useSettingConfigStore((store) => store.currency);
  const currencyRate = useSettingConfigStore((store) => store.currencyRate);

  const handleSinglePress = () => {
    if (optionsVisible) {
      if (selectedItemIds.includes(id)) {
        setSelectedItemIds((prev) => prev.filter((itemId) => itemId !== id));
        if (selectedItemIds.length === 1) {
          setOptionsVisible(false);
        }
      } else {
        handleLongPressOnTransaction(id);
      }
    } else {
      Alert.alert("Transaction details", `You pressed on transaction ${id}`);
    }
  };

  return (
    <Pressable
      onPress={handleSinglePress}
      onLongPress={() => handleLongPressOnTransaction(id)}
    >
      <CardView padding={15}>
        <View style={styles.cardBody}>
          <View style={{ ...styles.icon, backgroundColor: category?.color }}>
            {/* <Ionicons name="cafe-outline" size={24} color={"white"} /> */}
            <Text style={{ fontSize: 20 }}>{category?.icon}</Text>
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
              {category?.name}
            </Text>
          </View>
          <View>
            <BalanceRow
              style={{ ...styles.balanceRow }}
              currency={currency}
              currencyRate={currencyRate}
              expenseAmount={amount}
              color={
                expenseType === "expense" ? colors.expense : colors.success
              }
              expenseType={expenseType}
            />
            <Text style={{ fontSize: 12, color: colors.textSecondary }}>
              {date.toTimeString()}
            </Text>
          </View>
        </View>

        {optionsVisible && selectedItemIds.includes(id) && (
          <View
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              padding: 5,
            }}
          >
            <Ionicons
              name="checkbox-outline"
              size={24}
              color={colors.primary}
            />
          </View>
        )}
      </CardView>
    </Pressable>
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
  balanceRow: {
    flexDirection: "row",
    gap: 2,
    justifyContent: "flex-end",
  },
});
export default ExpenseCard;
