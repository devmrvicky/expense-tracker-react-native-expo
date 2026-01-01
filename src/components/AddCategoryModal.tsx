import { useSQLiteContext } from "expo-sqlite";
import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableHighlight,
  TouchableOpacity,
  View,
} from "react-native";
import { TextInput } from "react-native-gesture-handler";
import useSQLiteDB from "../hooks/useSQLiteDB";
import useTheme from "../hooks/useTheme";
import { ICategory } from "../types/data";
import useCategoriesStore from "../zustand/useCategoriesStore";
import CategoryIconsModal from "./CategoryIcons-modal";
import ModalView from "./utils/ModalView";

const AddCategoryModal = ({
  open,
  onClose,
  expenseType,
}: {
  open: boolean;
  onClose: () => void;
  expenseType: "expense" | "income";
}) => {
  const [selectedIcon, setSelectedIcon] = useState<string>("");
  const [openChooseIconModal, setOpenChooseIconModal] =
    useState<boolean>(false);
  const [categoryName, setCategoryName] = useState<string>("");
  const { colors } = useTheme();

  const addCategoryInLocal = useCategoriesStore(
    (store) => store.addCategoryInLocal
  );
  const updateRecentUsedCategories = useCategoriesStore(
    (store) => store.updateRecentUsedCategories
  );

  const { addCategory } = useSQLiteDB();

  const db = useSQLiteContext();

  const handleAddCategory = async () => {
    const newCategory: ICategory = {
      id: Date.now().toString(),
      color: "yellow",
      icon: selectedIcon,
      name: categoryName,
      type: expenseType,
    };

    await addCategory(newCategory);
    setCategoryName("");
    setSelectedIcon("");
    onClose();
  };

  useEffect(() => {
    return () => {
      setCategoryName("");
      setSelectedIcon("");
    };
  }, []);

  return (
    <ModalView open={open} onClose={onClose} title="Add category">
      <View style={styles.inputContainer}>
        <TouchableHighlight
          style={{ ...styles.iconBtn, borderColor: colors.border }}
          onPress={() => setOpenChooseIconModal(true)}
        >
          <Text style={{ fontSize: 20 }}>
            {selectedIcon ? selectedIcon : "➕"}
          </Text>
        </TouchableHighlight>
        <TextInput
          placeholder="Enter your category name"
          style={{
            ...styles.input,
            borderColor: colors.border,
            color: colors.textPrimary,
          }}
          placeholderTextColor={colors.textMuted}
          autoFocus
          value={categoryName}
          onChangeText={setCategoryName}
        />
        <TouchableOpacity
          style={{ ...styles.saveBtn, borderColor: colors.border }}
          onPress={handleAddCategory}
        >
          <Text style={{ color: colors.textPrimary }}>Save</Text>
        </TouchableOpacity>
      </View>

      <CategoryIconsModal
        open={openChooseIconModal}
        onClose={() => setOpenChooseIconModal(false)}
        selectedIcon={selectedIcon}
        setSelectedIcon={setSelectedIcon}
      />
    </ModalView>
  );
};

const styles = StyleSheet.create({
  inputContainer: { flexDirection: "row", alignItems: "center", gap: 10 },
  input: {
    flex: 1,
    borderWidth: 1,
    paddingHorizontal: 10,
    borderRadius: 10,
    textAlignVertical: "center",
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderWidth: 1,
    borderRadius: 100,
    alignItems: "center",
    justifyContent: "center",
  },
  saveBtn: {
    paddingHorizontal: 20,
    borderRadius: 100,
    borderWidth: 1,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default AddCategoryModal;
