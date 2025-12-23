import CardView from "@/src/components/utils/CardView";
import useTheme from "@/src/hooks/useTheme";
import { spacing } from "@/src/themes";
import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableHighlight,
  TouchableOpacity,
  View,
} from "react-native";

const newTransaction = () => {
  const { colors } = useTheme();
  return (
    <View style={{ ...styles.screen, backgroundColor: colors.background }}>
      {/* header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <Ionicons name="chevron-back" size={28} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={{ ...styles.headerText, color: colors.textPrimary }}>
          New Transaction
        </Text>
        <TouchableOpacity
          style={{ ...styles.saveButton, backgroundColor: colors.primaryLight }}
        >
          <Text style={{ color: colors.textOnPrimary }}>Save</Text>
          <Ionicons
            name="checkmark-outline"
            size={24}
            color={colors.textOnPrimary}
          />
        </TouchableOpacity>
      </View>

      <CardView>
        <View>
          {/* card header */}
          <View style={{ ...styles.cardHeader }}>
            <View
              style={{ ...styles.expenseType, backgroundColor: colors.primary }}
            >
              <Ionicons
                name="arrow-up-outline"
                size={24}
                color={colors.textOnPrimary}
              />
              <Text style={{ color: colors.textOnPrimary }}>Income</Text>
            </View>
            <View
              style={{ ...styles.expenseType, borderColor: colors.divider }}
            >
              <Ionicons
                name="arrow-down-outline"
                size={24}
                color={colors.textPrimary}
              />
              <Text style={{ color: colors.textPrimary }}>Expenses</Text>
            </View>
          </View>

          <View
            style={{
              ...styles.amountInputContainer,
              borderColor: colors.divider,
            }}
          >
            <TouchableHighlight>
              <Text
                style={{
                  fontSize: 28,
                  color: colors.textSecondary,
                  fontWeight: 500,
                }}
              >
                $
              </Text>
            </TouchableHighlight>
            <TextInput
              placeholder="0.00"
              placeholderTextColor={colors.textSecondary}
              style={{ ...styles.amountInput, color: colors.textPrimary }}
              inputMode="numeric"
            />
          </View>

          <View
            style={{
              ...styles.addNoteInputContainer,
              borderColor: colors.divider,
            }}
          >
            <TouchableOpacity>
              <Ionicons
                name="create-outline"
                size={24}
                color={colors.textPrimary}
              />
            </TouchableOpacity>
            <TextInput
              placeholder="Add a note"
              placeholderTextColor={colors.textSecondary}
              style={{
                ...styles.addNoteInput,
                color: colors.textPrimary,
              }}
            />
          </View>

          <View>
            <View style={{ ...styles.categoryHeader }}>
              <Ionicons
                name="pricetag-outline"
                size={24}
                color={colors.textSecondary}
              />
              <Text
                style={{
                  color: colors.textSecondary,
                  // fontWeight: 500,
                  fontSize: 18,
                }}
              >
                Category
              </Text>
              <TouchableOpacity style={{ ...styles.categoryAddBtn }}>
                <Ionicons
                  name="add-outline"
                  size={28}
                  color={colors.textSecondary}
                />
              </TouchableOpacity>
            </View>
            <View style={{ ...styles.categoryItemsContainer }}>
              <View
                style={{ ...styles.categoryItem, borderColor: colors.divider }}
              >
                <Ionicons
                  name="pizza-outline"
                  size={24}
                  color={colors.textMuted}
                />
                <Text style={{ color: colors.textMuted, fontWeight: 500 }}>
                  Food
                </Text>
              </View>
              <View
                style={{ ...styles.categoryItem, borderColor: colors.divider }}
              >
                <Ionicons
                  name="pizza-outline"
                  size={24}
                  color={colors.textMuted}
                />
                <Text style={{ color: colors.textMuted, fontWeight: 500 }}>
                  Food
                </Text>
              </View>
              <View
                style={{ ...styles.categoryItem, borderColor: colors.divider }}
              >
                <Ionicons
                  name="pizza-outline"
                  size={24}
                  color={colors.textMuted}
                />
                <Text style={{ color: colors.textMuted, fontWeight: 500 }}>
                  Food
                </Text>
              </View>
              <View
                style={{ ...styles.categoryItem, borderColor: colors.divider }}
              >
                <Ionicons
                  name="pizza-outline"
                  size={24}
                  color={colors.textMuted}
                />
                <Text style={{ color: colors.textMuted, fontWeight: 500 }}>
                  Food
                </Text>
              </View>
              <View
                style={{ ...styles.categoryItem, borderColor: colors.divider }}
              >
                <Ionicons
                  name="pizza-outline"
                  size={24}
                  color={colors.textMuted}
                />
                <Text style={{ color: colors.textMuted, fontWeight: 500 }}>
                  Food
                </Text>
              </View>
              <View
                style={{ ...styles.categoryItem, borderColor: colors.divider }}
              >
                <Ionicons
                  name="pizza-outline"
                  size={24}
                  color={colors.textMuted}
                />
                <Text style={{ color: colors.textMuted, fontWeight: 500 }}>
                  Food
                </Text>
              </View>
              <View
                style={{ ...styles.categoryItem, borderColor: colors.divider }}
              >
                <Ionicons
                  name="pizza-outline"
                  size={24}
                  color={colors.textMuted}
                />
                <Text style={{ color: colors.textMuted, fontWeight: 500 }}>
                  Food
                </Text>
              </View>
              <View
                style={{ ...styles.categoryItem, borderColor: colors.divider }}
              >
                <Ionicons
                  name="pizza-outline"
                  size={24}
                  color={colors.textMuted}
                />
                <Text style={{ color: colors.textMuted, fontWeight: 500 }}>
                  Food & drinks
                </Text>
              </View>
              <View
                style={{ ...styles.categoryItem, borderColor: colors.divider }}
              >
                <Ionicons
                  name="pizza-outline"
                  size={24}
                  color={colors.textMuted}
                />
                <Text style={{ color: colors.textMuted, fontWeight: 500 }}>
                  Food
                </Text>
              </View>
            </View>
          </View>
        </View>
      </CardView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: spacing.screenPaddingLg,
  },
  header: {
    height: 100,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  saveButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: 5,
    borderRadius: 100,
    paddingHorizontal: 10,
    gap: 5,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
    paddingVertical: 10,
  },
  expenseType: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    flex: 1,
    borderWidth: 1,
    borderRadius: 100,
    height: 50,
  },
  amountInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderBottomWidth: 2,
    paddingVertical: 10,
  },
  amountInput: {
    fontSize: 28,
    color: "black",
    fontWeight: 500,
    flex: 1,
  },
  addNoteInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 2,
    padding: 10,
    paddingVertical: 5,
    borderRadius: 10,
    marginVertical: 10,
  },
  addNoteInput: {
    flex: 1,
    fontSize: 18,
  },
  categoryHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 10,
  },
  categoryAddBtn: {
    marginLeft: "auto",
  },
  categoryItem: {
    flexDirection: "row",
    borderWidth: 1,
    borderRadius: 100,
    alignItems: "center",
    gap: 5,
    padding: 5,
    paddingHorizontal: 10,
  },
  categoryItemsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    paddingBottom: 20,
  },
});

export default newTransaction;
