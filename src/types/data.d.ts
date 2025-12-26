export interface ICategory {
  id: string;
  name: string;
  type: "expense" | "income";
  icon: string;
  color: string;
}

export interface ITransaction {
  id: string;
  amount: number;
  expenseType: "income" | "expense";
  category: ICategory;
  date: Date;
  shortNote: string;
  title: string;
}
