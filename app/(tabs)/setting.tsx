import CurrencyModal from "@/src/components/CurrencyModal";
import CardView from "@/src/components/utils/CardView";
import useSettingConfig from "@/src/hooks/useSettingConfig";
import useTheme from "@/src/hooks/useTheme";
import { spacing } from "@/src/themes";
import useSettingConfigStore from "@/src/zustand/useSettingConfigStore";
import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import {
  Image,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const setting = () => {
  const [openCurrencyModal, setOpenCurrencyModal] = React.useState(false);
  const { colors, isDarkMode, toggleDarkMode } = useTheme();

  // const setCurrency = useSettingConfigStore((store) => store.setCurrency);
  const currency = useSettingConfigStore((store) => store.currency);
  const { changeCurrency } = useSettingConfig();

  return (
    <View style={{ ...styles.screen, backgroundColor: colors.background }}>
      <View style={{ flex: 1, gap: 5 }}>
        <View style={styles.header}>
          <Text style={{ fontSize: 36, color: colors.primary }}>Settings</Text>

          <TouchableOpacity>
            <Ionicons name="search-outline" size={30} color={colors.primary} />
          </TouchableOpacity>
        </View>

        {/* appearance */}
        <View>
          <Text
            style={{ ...styles.settingsTitle, color: colors.textSecondary }}
          >
            Appearance
          </Text>
          <CardView>
            <View style={styles.cardBody}>
              <Text
                style={{ ...styles.cardBodyTitle, color: colors.textPrimary }}
              >
                Dark Theme
              </Text>
              <Switch
                value={isDarkMode}
                onValueChange={toggleDarkMode}
                trackColor={{
                  false: colors.textSecondary,
                  true: colors.textPrimary,
                }}
                thumbColor={colors.primary}
              />
            </View>
          </CardView>
          <Text
            style={{ ...styles.settingsTitle, color: colors.textSecondary }}
          >
            Others
          </Text>
          <CardView>
            <View style={styles.cardBody}>
              <Text
                style={{ ...styles.cardBodyTitle, color: colors.textPrimary }}
              >
                Currency
              </Text>
              <TouchableOpacity
                style={{
                  ...styles.currencySelector,
                  borderColor: colors.border,
                }}
                onPress={() => setOpenCurrencyModal(true)}
              >
                <Image
                  source={{
                    uri: `https://flagsapi.com/${currency.countryCode}/flat/64.png`,
                  }}
                  style={{ width: 32, height: 20, marginRight: 10 }}
                />
                <Text style={{ color: colors.textPrimary }}>
                  {currency.code}
                </Text>
                <Ionicons
                  name="chevron-down"
                  size={22}
                  color={colors.textPrimary}
                />
              </TouchableOpacity>
            </View>
          </CardView>
        </View>
      </View>

      {/* modals */}
      <CurrencyModal
        open={openCurrencyModal}
        onClose={() => setOpenCurrencyModal(false)}
        setCurrency={changeCurrency}
        currency={currency}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    paddingHorizontal: spacing.screenPaddingLg,
    flex: 1,
  },
  header: {
    height: 80,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  settingsTitle: {
    fontSize: 16,
    fontWeight: "500",
    paddingVertical: 10,
  },
  cardBody: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 10,
  },
  cardBodyTitle: {
    fontSize: 20,
  },
  currencySelector: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
});

export default setting;
