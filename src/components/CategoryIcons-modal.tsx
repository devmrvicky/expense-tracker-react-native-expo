import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import useTheme from "../hooks/useTheme";
import useCategoriesStore from "../zustand/useCategoriesStore";
import ModalView from "./utils/ModalView";

const CategoryIconsModal = ({
  open,
  onClose,
  selectedIcon,
  setSelectedIcon,
}: {
  open: boolean;
  onClose: () => void;
  selectedIcon: string;
  setSelectedIcon: React.Dispatch<React.SetStateAction<string>>;
}) => {
  const { colors } = useTheme();
  const categoryIcons = useCategoriesStore((store) => store.categoryIcons);
  return (
    <ModalView open={open} onClose={onClose} title="Choose icon" flex={0}>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
        {categoryIcons.map((icon, index) => (
          <TouchableOpacity
            key={index}
            style={{
              borderWidth: 1,
              borderColor: colors.border,
              width: 40,
              height: 40,
              borderRadius: 100,
              alignItems: "center",
              justifyContent: "center",
            }}
            onPress={() => {
              setSelectedIcon(icon);
              onClose();
            }}
          >
            <Text style={{ fontSize: 20 }}>{icon}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ModalView>
  );
};

export default CategoryIconsModal;
