import useTheme from "@/src/hooks/useTheme";
import React from "react";
import { StyleSheet, View } from "react-native";

const CardView = ({
  children,
  flexDirection,
  padding,
}: {
  children: React.ReactNode;
  flexDirection?:
    | "row"
    | "column"
    | "row-reverse"
    | "column-reverse"
    | undefined;
  padding?: number;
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
    // flex: 1,
    // flexDirection: "row",
    // justifyContent: "space-between",
    // alignItems: "center",
    padding: 10,
    // borderWidth: 1,
    paddingHorizontal: 20,
    borderRadius: 10,
    // marginTop: 10,
  },
});

export default CardView;
