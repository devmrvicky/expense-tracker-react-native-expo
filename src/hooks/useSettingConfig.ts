import { Alert } from "react-native";
import { ICurrency } from "../types/data";
import useSettingConfigStore from "../zustand/useSettingConfigStore";

const API = "https://open.er-api.com/v6/latest";

const getCurrencyRate = async (baseCurrency: string, newCurrency: string) => {
  try {
    const response = await fetch(`${API}/${baseCurrency}`);
    const data = await response.json();
    console.log(data);
    if (data.result === "success") {
      const rate = data.rates[newCurrency];
      return rate;
    } else {
      throw new Error("Failed to fetch currency rate");
    }
  } catch (error) {
    Alert.alert("Error", "Failed to fetch currency rate");
    console.error("Error fetching currency rate:", error);
  }
};

// a custome hook to use setting config store
const useSettingConfig = () => {
  const currency = useSettingConfigStore((store) => store.currency);
  const setCurrency = useSettingConfigStore((store) => store.setCurrency);
  const changeCurrencyRate = useSettingConfigStore(
    (store) => store.changeCurrencyRate
  );

  const changeCurrency = async (newCurrency: ICurrency) => {
    try {
      const rate = await getCurrencyRate(currency.code, newCurrency.code);
      changeCurrencyRate(rate);
      setCurrency(newCurrency);
    } catch (error) {}
  };

  return { changeCurrency };
};

export default useSettingConfig;
