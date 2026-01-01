import Ionicons from "@expo/vector-icons/Ionicons";
import React, { useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";
import useTheme from "../hooks/useTheme";
import { ICategory } from "../types/data";
import { CategoryList } from "./CategoryList";
import ModalView from "./utils/ModalView";

export default function CategoriesModel({
  open,
  onClose,
  categories,
  setSelectedCategory,
  selectedCategory,
}: {
  open: boolean;
  onClose: () => void;
  categories: ICategory[];
  setSelectedCategory: (category: ICategory) => void;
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
    <ModalView open={open} onClose={onClose} flex={1} title="Categories">
      {/* text input */}
      <View
        style={{
          ...styles.textInputContainer,
          borderColor: colors.textPrimary,
        }}
      >
        <Ionicons name="search-outline" size={24} color={colors.textPrimary} />
        <TextInput
          placeholder="Enter category name"
          style={{ ...styles.textInput, color: colors.textPrimary }}
          placeholderTextColor={colors.textMuted}
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>
      <CategoryList
        data={filteredCategories}
        setSelectedCategory={setSelectedCategory}
        selectedCategory={selectedCategory}
      />
    </ModalView>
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
