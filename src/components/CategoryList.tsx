import * as Haptics from "expo-haptics";
import React from "react";
import { FlatList, Text, TouchableHighlight, View } from "react-native";
import useTheme from "../hooks/useTheme";
import { radius, spacing } from "../themes";
import { ICategory } from "../types/data";
Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

interface ICategoryListProps {
  type?: "expense" | "income";
  data: ICategory[];
  emptyText?: string;
  setSelectedCategory: React.Dispatch<React.SetStateAction<ICategory | null>>;
  selectedCategory?: ICategory | null;
}

export const CategoryList = ({
  type,
  data,
  emptyText,
  setSelectedCategory,
  selectedCategory,
}: ICategoryListProps) => {
  const { colors } = useTheme();

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      numColumns={3}
      style={{ flex: 1 }}
      contentContainerStyle={{
        paddingVertical: spacing.screenPadding,
        // gap: 10,
      }}
      showsVerticalScrollIndicator={false}
      // columnWrapperStyle={{
      //   gap: spacing.lg,
      // }}
      renderItem={({ item }) => (
        <TouchableHighlight
          style={{
            flex: 1,
            padding: spacing.md,
            alignItems: "center",
            borderRadius: radius.md,
            backgroundColor:
              item.id === selectedCategory?.id
                ? colors.primaryLight
                : colors.card,
          }}
          underlayColor={colors.overlay}
          onPress={() => {
            setSelectedCategory(item);
            // Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          }}
        >
          <View
            style={{
              alignItems: "center",
            }}
          >
            <View
              style={{
                backgroundColor: item.color,
                width: 48,
                height: 48,
                borderRadius: radius.round,
                alignItems: "center",
                justifyContent: "center",
                marginBottom: spacing.sm,
              }}
            >
              <Text
                style={{ fontSize: 22, textOverflow: "ellipsis" }}
                numberOfLines={1}
              >
                {item.icon}
              </Text>
            </View>

            <Text
              style={{
                // ...typography.styles.bodySmall,
                color:
                  item.id === selectedCategory?.id
                    ? colors.textOnPrimary
                    : colors.textPrimary,
                textAlign: "center",
              }}
            >
              {item.name}
            </Text>
          </View>
        </TouchableHighlight>
      )}
      ListEmptyComponent={() => (
        <Text
          style={{
            fontSize: 16,
            textAlign: "center",
            color: colors.textSecondary,
          }}
        >
          {emptyText}
        </Text>
      )}
    />
  );
};
