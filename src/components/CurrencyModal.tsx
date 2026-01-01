import Ionicons from "@expo/vector-icons/Ionicons";
import React, { useMemo } from "react";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import useTheme from "../hooks/useTheme";
import { ICurrency } from "../types/data";
import { ALL_CURRENCIES } from "../zustand/useSettingConfigStore";
import ModalView from "./utils/ModalView";

const CurrencyModal = ({
  open,
  onClose,
  setCurrency,
  currency,
}: {
  open: boolean;
  onClose: () => void;
  setCurrency: (currency: ICurrency) => void;
  currency: ICurrency;
}) => {
  const [allcurrencies, setAllCurrencies] =
    React.useState<ICurrency[]>(ALL_CURRENCIES);
  const [searchText, setSearchText] = React.useState<string>("");
  const { colors } = useTheme();

  const filteredCurrencies = useMemo(() => {
    return allcurrencies.filter(
      (currency) =>
        currency.code.toLowerCase().includes(searchText.toLowerCase()) ||
        currency.name.toLowerCase().includes(searchText.toLowerCase()) ||
        currency.symbol.toLowerCase().includes(searchText.toLowerCase()) ||
        currency.countryCode.toLowerCase().includes(searchText.toLowerCase())
    );
  }, [allcurrencies, searchText]);

  // React.useEffect(() => {

  // }, []);

  return (
    <ModalView title="Select Currency" flex={1} onClose={onClose} open={open}>
      {/* search box */}
      <View style={{ ...styles.searchBox, borderColor: colors.border }}>
        <Ionicons name="search-outline" size={24} color={colors.textPrimary} />
        <TextInput
          style={{ ...styles.searchInput, color: colors.textPrimary }}
          placeholder="Enter name or symbol, code"
          placeholderTextColor={colors.textMuted}
          numberOfLines={1}
          textAlignVertical="center"
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>

      {/* currency list */}
      <View style={{ ...styles.currencyListContainer }}>
        <FlatList
          data={filteredCurrencies}
          keyExtractor={(item) => item.code}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => {
                setCurrency(item);
                onClose();
              }}
              style={{ marginBottom: 5 }}
            >
              <View
                style={{
                  ...styles.currencyItem,
                  backgroundColor:
                    item.code === currency.code
                      ? colors.primaryDark
                      : colors.card,
                }}
              >
                <Text
                  style={{
                    color:
                      item.code === currency.code
                        ? colors.textOnPrimary
                        : colors.textMuted,
                    fontSize: 20,
                    fontWeight: "bold",
                    width: 50,
                  }}
                >
                  {item.symbol}
                </Text>
                <Image
                  source={{
                    uri: `https://flagsapi.com/${item.countryCode}/flat/64.png`,
                  }}
                  style={{ width: 32, height: 20, marginRight: 10 }}
                />
                <Text
                  style={{
                    ...styles.currencyCode,
                    color:
                      item.code === currency.code
                        ? colors.textOnPrimary
                        : colors.textPrimary,
                  }}
                >
                  {item.code}
                </Text>
                <Text
                  style={{
                    ...styles.currencyName,
                    color:
                      item.code === currency.code
                        ? colors.textOnPrimary
                        : colors.textPrimary,
                  }}
                >
                  {item.name}
                </Text>
              </View>
            </Pressable>
          )}
          ListEmptyComponent={<Text>There is no currency</Text>}
          style={{ flex: 1 }}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </ModalView>
  );
};

const styles = StyleSheet.create({
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  currencyListContainer: {
    flex: 1,
    gap: 10,
  },
  currencyItem: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    // justifyContent: "space-between",
    paddingVertical: 10,
    paddingHorizontal: 15,
    gap: 10,
    borderRadius: 8,
  },
  currencyCode: {
    fontWeight: "bold",
  },
  currencyName: {
    color: "#666",
  },
});

export default CurrencyModal;
