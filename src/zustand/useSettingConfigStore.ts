import { create } from "zustand";
import { ICurrency } from "../types/data";

interface SettingConfigState {
  currency: ICurrency;
  setCurrency: (currency: ICurrency) => void;
  currencyRate: number;
  changeCurrencyRate: (currencyRate: number) => void;
}

export const ALL_CURRENCIES = [
  { countryCode: "AF", code: "AFN", symbol: "؋", name: "Afghan Afghani" },
  { countryCode: "AL", code: "ALL", symbol: "L", name: "Albanian Lek" },
  { countryCode: "DZ", code: "DZD", symbol: "د.ج", name: "Algerian Dinar" },
  { countryCode: "AO", code: "AOA", symbol: "Kz", name: "Angolan Kwanza" },
  { countryCode: "AR", code: "ARS", symbol: "$", name: "Argentine Peso" },
  { countryCode: "AM", code: "AMD", symbol: "֏", name: "Armenian Dram" },
  { countryCode: "AW", code: "AWG", symbol: "ƒ", name: "Aruban Florin" },
  { countryCode: "AU", code: "AUD", symbol: "$", name: "Australian Dollar" },
  { countryCode: "AZ", code: "AZN", symbol: "₼", name: "Azerbaijani Manat" },

  { countryCode: "BS", code: "BSD", symbol: "$", name: "Bahamian Dollar" },
  { countryCode: "BH", code: "BHD", symbol: ".د.ب", name: "Bahraini Dinar" },
  { countryCode: "BD", code: "BDT", symbol: "৳", name: "Bangladeshi Taka" },
  { countryCode: "BB", code: "BBD", symbol: "$", name: "Barbadian Dollar" },
  { countryCode: "BY", code: "BYN", symbol: "Br", name: "Belarusian Ruble" },
  { countryCode: "BZ", code: "BZD", symbol: "$", name: "Belize Dollar" },
  {
    countryCode: "BJ",
    code: "XOF",
    symbol: "CFA",
    name: "West African CFA Franc",
  },
  { countryCode: "BM", code: "BMD", symbol: "$", name: "Bermudian Dollar" },
  { countryCode: "BT", code: "BTN", symbol: "Nu.", name: "Bhutanese Ngultrum" },
  { countryCode: "BO", code: "BOB", symbol: "Bs.", name: "Bolivian Boliviano" },
  { countryCode: "BW", code: "BWP", symbol: "P", name: "Botswana Pula" },
  { countryCode: "BR", code: "BRL", symbol: "R$", name: "Brazilian Real" },
  { countryCode: "BN", code: "BND", symbol: "$", name: "Brunei Dollar" },
  { countryCode: "BG", code: "BGN", symbol: "лв", name: "Bulgarian Lev" },

  { countryCode: "KH", code: "KHR", symbol: "៛", name: "Cambodian Riel" },
  {
    countryCode: "CM",
    code: "XAF",
    symbol: "CFA",
    name: "Central African CFA Franc",
  },
  { countryCode: "CA", code: "CAD", symbol: "$", name: "Canadian Dollar" },
  { countryCode: "CL", code: "CLP", symbol: "$", name: "Chilean Peso" },
  { countryCode: "CN", code: "CNY", symbol: "¥", name: "Chinese Yuan" },
  { countryCode: "CO", code: "COP", symbol: "$", name: "Colombian Peso" },
  { countryCode: "CR", code: "CRC", symbol: "₡", name: "Costa Rican Colón" },
  { countryCode: "HR", code: "HRK", symbol: "kn", name: "Croatian Kuna" },
  { countryCode: "CU", code: "CUP", symbol: "$", name: "Cuban Peso" },

  { countryCode: "CZ", code: "CZK", symbol: "Kč", name: "Czech Koruna" },
  { countryCode: "DK", code: "DKK", symbol: "kr", name: "Danish Krone" },
  { countryCode: "DO", code: "DOP", symbol: "RD$", name: "Dominican Peso" },
  { countryCode: "EG", code: "EGP", symbol: "£", name: "Egyptian Pound" },
  { countryCode: "ER", code: "ERN", symbol: "Nkf", name: "Eritrean Nakfa" },
  { countryCode: "ET", code: "ETB", symbol: "Br", name: "Ethiopian Birr" },

  { countryCode: "EU", code: "EUR", symbol: "€", name: "Euro" },
  { countryCode: "FJ", code: "FJD", symbol: "$", name: "Fijian Dollar" },

  { countryCode: "GE", code: "GEL", symbol: "₾", name: "Georgian Lari" },
  { countryCode: "GH", code: "GHS", symbol: "₵", name: "Ghanaian Cedi" },
  { countryCode: "GT", code: "GTQ", symbol: "Q", name: "Guatemalan Quetzal" },
  { countryCode: "GY", code: "GYD", symbol: "$", name: "Guyanese Dollar" },

  { countryCode: "HT", code: "HTG", symbol: "G", name: "Haitian Gourde" },
  { countryCode: "HN", code: "HNL", symbol: "L", name: "Honduran Lempira" },
  { countryCode: "HK", code: "HKD", symbol: "$", name: "Hong Kong Dollar" },
  { countryCode: "HU", code: "HUF", symbol: "Ft", name: "Hungarian Forint" },

  { countryCode: "IS", code: "ISK", symbol: "kr", name: "Icelandic Króna" },
  { countryCode: "IN", code: "INR", symbol: "₹", name: "Indian Rupee" },
  { countryCode: "ID", code: "IDR", symbol: "Rp", name: "Indonesian Rupiah" },
  { countryCode: "IR", code: "IRR", symbol: "﷼", name: "Iranian Rial" },
  { countryCode: "IQ", code: "IQD", symbol: "ع.د", name: "Iraqi Dinar" },
  { countryCode: "IL", code: "ILS", symbol: "₪", name: "Israeli New Shekel" },

  { countryCode: "JP", code: "JPY", symbol: "¥", name: "Japanese Yen" },
  { countryCode: "JO", code: "JOD", symbol: "د.ا", name: "Jordanian Dinar" },
  { countryCode: "KZ", code: "KZT", symbol: "₸", name: "Kazakhstani Tenge" },
  { countryCode: "KE", code: "KES", symbol: "KSh", name: "Kenyan Shilling" },
  { countryCode: "KR", code: "KRW", symbol: "₩", name: "South Korean Won" },
  { countryCode: "KW", code: "KWD", symbol: "د.ك", name: "Kuwaiti Dinar" },

  { countryCode: "LA", code: "LAK", symbol: "₭", name: "Lao Kip" },
  { countryCode: "LB", code: "LBP", symbol: "£", name: "Lebanese Pound" },
  { countryCode: "LK", code: "LKR", symbol: "Rs", name: "Sri Lankan Rupee" },

  { countryCode: "MY", code: "MYR", symbol: "RM", name: "Malaysian Ringgit" },
  { countryCode: "MX", code: "MXN", symbol: "$", name: "Mexican Peso" },
  { countryCode: "MA", code: "MAD", symbol: "د.م.", name: "Moroccan Dirham" },

  { countryCode: "NP", code: "NPR", symbol: "Rs", name: "Nepalese Rupee" },
  { countryCode: "NG", code: "NGN", symbol: "₦", name: "Nigerian Naira" },
  { countryCode: "NO", code: "NOK", symbol: "kr", name: "Norwegian Krone" },

  { countryCode: "PK", code: "PKR", symbol: "₨", name: "Pakistani Rupee" },
  { countryCode: "PH", code: "PHP", symbol: "₱", name: "Philippine Peso" },
  { countryCode: "PL", code: "PLN", symbol: "zł", name: "Polish Złoty" },

  { countryCode: "QA", code: "QAR", symbol: "﷼", name: "Qatari Riyal" },
  { countryCode: "RO", code: "RON", symbol: "lei", name: "Romanian Leu" },
  { countryCode: "RU", code: "RUB", symbol: "₽", name: "Russian Ruble" },

  { countryCode: "SA", code: "SAR", symbol: "﷼", name: "Saudi Riyal" },
  { countryCode: "SE", code: "SEK", symbol: "kr", name: "Swedish Krona" },
  { countryCode: "SG", code: "SGD", symbol: "$", name: "Singapore Dollar" },
  { countryCode: "ZA", code: "ZAR", symbol: "R", name: "South African Rand" },

  { countryCode: "TH", code: "THB", symbol: "฿", name: "Thai Baht" },
  { countryCode: "TR", code: "TRY", symbol: "₺", name: "Turkish Lira" },
  { countryCode: "UA", code: "UAH", symbol: "₴", name: "Ukrainian Hryvnia" },

  { countryCode: "US", code: "USD", symbol: "$", name: "US Dollar" },
  { countryCode: "UY", code: "UYU", symbol: "$", name: "Uruguayan Peso" },

  { countryCode: "VN", code: "VND", symbol: "₫", name: "Vietnamese Dong" },
  { countryCode: "ZM", code: "ZMW", symbol: "ZK", name: "Zambian Kwacha" },
  { countryCode: "ZW", code: "ZWL", symbol: "$", name: "Zimbabwean Dollar" },
];

const useSettingConfigStore = create<SettingConfigState>()((set) => ({
  currency: { countryCode: "US", code: "USD", symbol: "$", name: "US Dollar" },
  setCurrency: (currency: ICurrency) => set({ currency }),
  currencyRate: 1,
  changeCurrencyRate: (currencyRate: number) => set(() => ({ currencyRate })),
}));

export default useSettingConfigStore;
