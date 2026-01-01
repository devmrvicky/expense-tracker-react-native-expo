import useTheme from "@/src/hooks/useTheme";
import React from "react";
import { StyleSheet, View } from "react-native";

const CardView = ({
  children,
  flexDirection,
  padding,
  onFocus,
}: {
  children: React.ReactNode;
  flexDirection?:
    | "row"
    | "column"
    | "row-reverse"
    | "column-reverse"
    | undefined;
  padding?: number;
  onFocus?: () => void;
}) => {
  const { colors } = useTheme();
  return (
    <View
      style={{
        ...styles.container,
        backgroundColor: colors.card,
        flexDirection,
        padding,
      }}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
});

export default CardView;
