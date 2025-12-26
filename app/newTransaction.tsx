import AddCategoryModal from "@/src/components/AddCategoryModal";
import CategoriesModel from "@/src/components/CategoriesModel";
import { CategoryList } from "@/src/components/CategoryList";
import ExpensTypeBtn from "@/src/components/ExpensTypeBtn";
import ShortNoteModal from "@/src/components/ShortNoteModal";
import Backbutton from "@/src/components/utils/Backbutton";
import CardView from "@/src/components/utils/CardView";
// import { categories } from "@/src/data/categories";
import useTheme from "@/src/hooks/useTheme";
import { spacing } from "@/src/themes";
import { ICategory, ITransaction } from "@/src/types/data";
import useTransactionsStore from "@/src/zustand/storage";
import useCategoriesStore from "@/src/zustand/useCategoriesStore";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  ToastAndroid,
  TouchableHighlight,
  TouchableOpacity,
  View,
} from "react-native";

const newTransaction = () => {
  const [openAddCategoryModal, setOpenAddCategoryModal] =
    useState<boolean>(false);
  const [openShortNoteModal, setOpenShortNoteModal] = useState<boolean>(false);
  const [shortNote, setShortNote] = useState<string>("");
  const [expenseType, setExpenseType] = useState<"expense" | "income">(
    "expense"
  );
  const [selectedCategory, setSelectedCategory] = useState<ICategory | null>(
    null
  );
  const [amount, setAmount] = useState<number>();
  const [openCategoryModel, setOpenCategoryModel] = useState<boolean>(false);
  const [title, setTitle] = useState<string>("");
  const { colors } = useTheme();

  const addTransaction = useTransactionsStore((store) => store.addTransaction);
  const categories = useCategoriesStore((store) => store.categories);
  const recentUsedCategories = useCategoriesStore(
    (store) => store.recentUsedCategories
  );
  const updateRecentUsedCategories = useCategoriesStore(
    (store) => store.updateRecentUsedCategories
  );

  const uniqueCategories = new Set([...recentUsedCategories, ...categories]);

  const router = useRouter();

  const handleSaveTransaction = () => {
    if (!expenseType || !selectedCategory || !amount) {
      ToastAndroid.show("Please fill all the fields", ToastAndroid.SHORT);
      return;
    }
    const newTransaction: ITransaction = {
      amount,
      category: selectedCategory,
      date: new Date(),
      expenseType,
      id: Date.now().toString(),
      title,
      shortNote,
    };
    addTransaction(newTransaction);
    updateRecentUsedCategories(selectedCategory);
    ToastAndroid.show("Transaction saved successfully", ToastAndroid.SHORT);
    router.dismiss();
  };

  // useEffect(() => {
  //   StorageService.get(STORAGE_KEYS.RECENT_USED_CATEGORIES).then((value) => {
  //     if (value) {
  //       setRecentUsedCategories(value as ICategory[]);
  //     }
  //   });
  // });
  return (
    <View style={{ ...styles.screen, backgroundColor: colors.background }}>
      {/* header */}
      <View style={styles.header}>
        <Backbutton />
        <Text style={{ ...styles.headerText, color: colors.textPrimary }}>
          New Transaction
        </Text>
        <TouchableOpacity
          style={{
            ...styles.saveButton,
            backgroundColor:
              expenseType && selectedCategory && amount
                ? colors.primary
                : colors.primaryLight,
          }}
          onPress={handleSaveTransaction}
        >
          <Text style={{ color: colors.textOnPrimary }}>Save</Text>
          <Ionicons
            name="checkmark-outline"
            size={24}
            color={colors.textOnPrimary}
          />
        </TouchableOpacity>
      </View>

      {/* <ScrollView> */}
      <CardView>
        <View style={{ height: "100%" }}>
          {/* card header */}
          <View style={{ ...styles.cardHeader }}>
            <ExpensTypeBtn
              selectedCategory={selectedCategory}
              expenseType="expense"
              activeExpenseType={expenseType}
              setActiveExpenseType={setExpenseType}
            />
            <ExpensTypeBtn
              selectedCategory={selectedCategory}
              expenseType="income"
              activeExpenseType={expenseType}
              setActiveExpenseType={setExpenseType}
            />
            {/* <View
              style={{
                ...styles.expenseType,
                backgroundColor: colors.primary,
              }}
            >
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
              >
                <View
                  style={{
                    ...styles.expenseIcon,
                    backgroundColor: colors.income,
                  }}
                >
                  <Ionicons name="arrow-up-outline" size={16} color={"white"} />
                </View>

                <Text style={{ color: colors.textOnPrimary }}>Income</Text>
              </View>
              {selectedCategory && (
                <Text style={{ color: colors.textMuted, fontSize: 12 }}>
                  {selectedCategory.icon} {selectedCategory.name}
                </Text>
              )}
            </View>

            <View
              style={{
                ...styles.expenseType,
                // backgroundColor: colors.primary,
              }}
            >
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
              >
                <View
                  style={{
                    ...styles.expenseIcon,
                    backgroundColor: colors.expense,
                  }}
                >
                  <Ionicons
                    name="arrow-down-outline"
                    size={16}
                    color={"white"}
                  />
                </View>

                <Text style={{ color: colors.textOnPrimary }}>Expense</Text>
              </View>
              {selectedCategory && (
                <Text style={{ color: colors.textMuted, fontSize: 12 }}>
                  {selectedCategory.icon} {selectedCategory.name}
                </Text>
              )}
            </View> */}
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
              autoFocus
              value={amount?.toString()}
              onChangeText={(text) => setAmount(Number(text))}
            />
          </View>

          <View
            style={{
              ...styles.addNoteInputContainer,
              borderColor: colors.divider,
            }}
          >
            <TouchableOpacity onPress={() => setOpenShortNoteModal(true)}>
              <Ionicons
                name="create-outline"
                size={24}
                color={colors.textPrimary}
              />
            </TouchableOpacity>
            <TextInput
              placeholder="Transaction title"
              placeholderTextColor={colors.textSecondary}
              style={{
                ...styles.addNoteInput,
                color: colors.textPrimary,
              }}
              value={title}
              onChangeText={setTitle}
            />
          </View>

          <View style={{ flex: 1 }}>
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
              <TouchableOpacity
                style={{ ...styles.categoryAddBtn }}
                onPress={() => setOpenAddCategoryModal(true)}
              >
                <Ionicons
                  name="add-outline"
                  size={28}
                  color={colors.textSecondary}
                />
              </TouchableOpacity>
            </View>
            <View style={{ ...styles.categoryItemsContainer }}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Text>Recent used categories</Text>
                <TouchableOpacity onPress={() => setOpenCategoryModel(true)}>
                  <Text style={{ color: colors.primary }}>View all</Text>
                </TouchableOpacity>
              </View>

              <CategoryList
                data={Array.from(uniqueCategories).slice(0, 6)}
                setSelectedCategory={setSelectedCategory}
                selectedCategory={selectedCategory}
              />
            </View>
          </View>
        </View>
      </CardView>
      <CategoriesModel
        open={openCategoryModel}
        onClose={() => setOpenCategoryModel(false)}
        setSelectedCategory={setSelectedCategory}
        selectedCategory={selectedCategory}
      />
      <ShortNoteModal
        open={openShortNoteModal}
        onClose={() => setOpenShortNoteModal(false)}
        setShortNote={setShortNote}
        shortNote={shortNote}
      />
      <AddCategoryModal
        open={openAddCategoryModal}
        onClose={() => setOpenAddCategoryModal(false)}
        expenseType={expenseType}
        // setShortNote={setShortNote}
        // shortNote={shortNote}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    height: "auto",
    paddingHorizontal: spacing.screenPaddingLg,
    paddingBottom: spacing.screenPaddingLg,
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
    // flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    borderWidth: 1,
    borderRadius: 100,
    height: 50,
  },
  expenseIcon: {
    width: 20,
    height: 20,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 100,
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
    height: "auto",
    flex: 1,
    // flexDirection: "row",
    // flexWrap: "wrap",
    // gap: 10,
    paddingBottom: 20,
  },
});

export default newTransaction;
