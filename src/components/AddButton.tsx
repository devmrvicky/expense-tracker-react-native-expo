import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, TouchableHighlight } from "react-native";
import { IColorSchema } from "../themes/theme";

const AddButton = ({ colors }: { colors: IColorSchema }) => {
  const router = useRouter();
  return (
    <TouchableHighlight
      style={{
        ...styles.addButton,
        backgroundColor: colors.primaryLight,
      }}
      underlayColor={colors.primary}
      onPress={() => {
        router.navigate("/newTransaction");
      }}
    >
      <Ionicons name="add-outline" size={32} color="white" />
    </TouchableHighlight>
  );
};

const styles = StyleSheet.create({
  addButton: {
    width: 60,
    height: 60,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 100,
    position: "absolute",
    bottom: 20,
    right: 20,
  },
});

export default AddButton;
