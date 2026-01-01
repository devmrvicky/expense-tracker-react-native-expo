import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import useDate from "../hooks/useDate";
import useTheme from "../hooks/useTheme";

const DateChanger = () => {
  const { colors } = useTheme();
  const { formatedDate, handleIncreaseDate, handleDecreaseDate } = useDate();

  return (
    <View style={{ ...styles.container, backgroundColor: colors.card }}>
      <TouchableOpacity onPress={handleDecreaseDate}>
        <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
      </TouchableOpacity>
      <TouchableOpacity style={styles.date}>
        <Text style={{ ...styles.dateText, color: colors.textPrimary }}>
          {formatedDate}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={handleIncreaseDate}>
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
