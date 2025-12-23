import AddButton from "@/src/components/AddButton";
import BalanceCard from "@/src/components/BalanceCard";
import DateChanger from "@/src/components/DateChanger";
import ExpenseCard from "@/src/components/ExpenseCard";
import UserProfile from "@/src/components/UserProfile";
import useTheme from "@/src/hooks/useTheme";
import { spacing } from "@/src/themes";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function Home() {
  const { colors } = useTheme();
  return (
    // <ScrollView>
    <View style={{ ...styles.homeScreen, backgroundColor: colors.background }}>
      <ScrollView
        StickyHeaderComponent={DateChanger}
        showsVerticalScrollIndicator={false}
        // stickyHeaderIndices={[1]}
      >
        <View style={{ flex: 1, gap: 5 }}>
          <View style={styles.header}>
            <UserProfile userName="VikashK." />
            {/* <TouchableOpacity>
            <Ionicons name="exit-outline" size={24} color="black" />
          </TouchableOpacity> */}
          </View>
          <DateChanger />
          <BalanceCard />
          <Text style={{ ...styles.recentExpenses, color: colors.textPrimary }}>
            Recent expenses
          </Text>
          <ExpenseCard />
          <ExpenseCard />
          <ExpenseCard />
          <ExpenseCard />
          <ExpenseCard />
          <ExpenseCard />
          <ExpenseCard />
          <ExpenseCard />
          <ExpenseCard />
          <ExpenseCard />
          <ExpenseCard />
          <ExpenseCard />
        </View>
      </ScrollView>
      <AddButton colors={colors} />
    </View>
    // </ScrollView>
  );
}

const styles = StyleSheet.create({
  homeScreen: {
    height: "100%",
    paddingHorizontal: spacing.screenPaddingLg,
    flex: 1,
    gap: 5,
    position: "relative",
  },
  header: {
    height: 100,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  recentExpenses: {
    fontSize: 18,
    fontWeight: 500, //"medium",
    paddingVertical: 10,
  },

  cardBody: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
  },
  icon: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 100,
    backgroundColor: "green",
  },
  title: {},
  amount: {},
});
