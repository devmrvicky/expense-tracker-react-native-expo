// this hook will be responsible for managing date changes (like next day, previous day etc.), will use the zustand store to update the date in the global state
// this hook will provide functions to increase and decrease the date based on the filter (day, week, month, year) and current date on the basis of what user selects in the filter
import { useCallback, useEffect, useState } from "react";
import useTransactionsStore from "../zustand/useTransactionsStore";

const months = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];

const useDate = () => {
  const [formatedDate, setFormateDate] = useState<string>("");
  const { filterExpensesBy } = useTransactionsStore();
  const date = useTransactionsStore((store) => store.date);
  const setDate = useTransactionsStore((store) => store.setDate);
  const month = date.getMonth();
  const day = date.getDate();
  const year = date.getFullYear();

  const handleChangeDateFormate = () => {
    switch (filterExpensesBy) {
      case "day":
        setFormateDate(`${day} ${months[month]},  ${year}`);
        break;
      case "week":
        setFormateDate(`${day} ${months[month]},  ${year}`);
        break;
      case "month":
        setFormateDate(`${months[month]},  ${year}`);
        break;
      case "year":
        setFormateDate(`${year}`);
        break;
      default:
        setFormateDate(`${day}/${months[month]}/${year}`);
    }
  };

  const handleIncreaseDate = useCallback(() => {
    const month = date.getMonth();
    const day = date.getDate();
    const year = date.getFullYear();
    switch (filterExpensesBy) {
      case "day":
        setDate(new Date(year, month, day + 1));
        break;
      case "week":
        setDate(new Date(year, month, day + 7));
        break;
      case "month":
        setDate(new Date(year, month + 1, day));
        break;
      case "year":
        setDate(new Date(year + 1, month, day));
        break;
      default:
        setDate(new Date());
    }
    // let newDate: Date;
  }, [date, filterExpensesBy]);

  const handleDecreaseDate = useCallback(() => {
    const month = date.getMonth();
    const day = date.getDate();
    const year = date.getFullYear();
    switch (filterExpensesBy) {
      case "day":
        setDate(new Date(year, month, day - 1));
        break;
      case "week":
        setDate(new Date(year, month, day - 7));
        break;
      case "month":
        setDate(new Date(year, month - 1, day));
        break;
      case "year":
        setDate(new Date(year - 1, month, day));
        break;
      default:
        setDate(new Date());
    }
  }, [date, filterExpensesBy]);

  useEffect(() => {
    handleChangeDateFormate();
  }, [month, day, year, filterExpensesBy]);

  return {
    handleChangeDateFormate,
    formatedDate,
    handleIncreaseDate,
    handleDecreaseDate,
  };
};

export default useDate;
