import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import useTheme from "../hooks/useTheme";
import { spacing } from "../themes";

interface IUserProfileProps {
  userImg?: string;
  userName?: string;
}

const UserProfile = ({ userImg, userName }: IUserProfileProps) => {
  const { colors } = useTheme();
  return (
    <View style={styles.user}>
      <Ionicons
        name="person-circle-outline"
        size={50}
        color={colors.textPrimary}
      />
      <View style={styles.userTitle}>
        <Text style={{ color: colors.textMuted }}>Welcome, </Text>
        <Text
          style={{
            color: colors.textPrimary,
            fontSize: spacing.xxl,
            fontWeight: 500,
          }}
        >
          {userName ? userName : "Guest"}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  user: {
    flexDirection: "row",
    alignItems: "center",
  },
  userTitle: {
    marginLeft: 10,
  },
});

export default UserProfile;
