import useTheme from "@/src/hooks/useTheme";
import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

export default function ModalView({
  children,
  open,
  onClose,
  title,
  flex,
}: {
  children: React.ReactNode;
  open: boolean;
  onClose: () => void;
  title?: string;
  flex?: number;
}) {
  const { colors } = useTheme();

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
          style={{
            ...styles.modalView,
            backgroundColor: colors.background,
            flex,
          }}
        >
          <View style={styles.modalHeader}>
            {title && (
              <Text style={{ fontSize: 20, color: colors.textPrimary }}>
                {title}
              </Text>
            )}
            <Pressable onPress={() => onClose()}>
              <Ionicons
                name="close-outline"
                size={24}
                color={colors.textPrimary}
              />
            </Pressable>
          </View>
          {children}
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
});
