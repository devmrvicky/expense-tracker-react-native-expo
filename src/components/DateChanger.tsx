import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import useTheme from "../hooks/useTheme";
import useTransactionsStore from "../zustand/storage";

const months = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];

const DateChanger = () => {
  const { colors } = useTheme();
  const Date = useTransactionsStore((store) => store.date);
  const formatedDate = `${Date.getDate()} ${
    months[Date.getMonth()]
  }, ${Date.getFullYear()}`;

  return (
    <View style={{ ...styles.container, backgroundColor: colors.card }}>
      <TouchableOpacity>
        <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
      </TouchableOpacity>
      <TouchableOpacity style={styles.date}>
        <Text style={{ ...styles.dateText, color: colors.textPrimary }}>
          {formatedDate}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity>
        <Ionicons name="chevron-forward" size={24} color={colors.textPrimary} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
    // borderWidth: 1,
    paddingHorizontal: 20,
    height: 50,
    borderRadius: 10,
    position: "sticky",
    top: 0,
  },
  date: {
    flex: 1,
    textAlign: "center",
    justifyContent: "center",
  },
  dateText: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
});

export default DateChanger;
