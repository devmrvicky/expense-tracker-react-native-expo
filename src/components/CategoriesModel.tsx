import Ionicons from "@expo/vector-icons/Ionicons";
import React, { useState } from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { categories } from "../data/categories";
import useTheme from "../hooks/useTheme";
import { ICategory } from "../types/data";
import { CategoryList } from "./CategoryList";

export default function CategoriesModel({
  open,
  onClose,
  setSelectedCategory,
  selectedCategory,
}: {
  open: boolean;
  onClose: () => void;
  setSelectedCategory: React.Dispatch<React.SetStateAction<ICategory | null>>;
  selectedCategory: ICategory | null;
}) {
  const [searchText, setSearchText] = useState<string>("");
  const { colors } = useTheme();

  const filteredCategories = categories.filter((catetory) => {
    return (
      catetory.name.toLowerCase().includes(searchText.toLowerCase()) ||
      catetory.type.toLowerCase().includes(searchText.toLowerCase())
    );
  });

  return (
    <Modal
      visible={open}
      animationType="slide"
      backdropColor={"#0000002d"}
      transparent={false}
      onRequestClose={() => {
        onClose();
      }}
    >
      <Pressable style={styles.centeredView}>
        {/* <View> */}
        <View
          style={{ ...styles.modalView, backgroundColor: colors.background }}
        >
          <View style={styles.modalHeader}>
            <Text style={{ fontSize: 20 }}>Categories</Text>
            <Pressable onPress={() => onClose()}>
              <Ionicons
                name="close-outline"
                size={24}
                color={colors.textPrimary}
              />
            </Pressable>
          </View>
          {/* text input */}
          <View
            style={{
              ...styles.textInputContainer,
              borderColor: colors.textPrimary,
            }}
          >
            <Ionicons
              name="search-outline"
              size={24}
              color={colors.textPrimary}
            />
            <TextInput
              placeholder="Enter category name"
              style={styles.textInput}
              value={searchText}
              onChangeText={setSearchText}
            />
          </View>
          <CategoryList
            data={filteredCategories}
            setSelectedCategory={setSelectedCategory}
            selectedCategory={selectedCategory}
          />
        </View>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: "flex-end",
    width: "100%",
  },
  modalView: {
    flex: 1,
    padding: 20,
    // alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    gap: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    height: 40,
  },
  textInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderRadius: 10,
  },
  textInput: {
    width: "100%",
    height: 50,
    padding: 10,
    fontSize: 18,
  },
});
