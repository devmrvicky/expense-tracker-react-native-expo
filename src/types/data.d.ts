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
  categoryId: ICategory["id"];
  createdAt: Date;
  shortNote: string;
  title: string;
}

export interface ICurrency {
  countryCode: string;
  code: string;
  symbol: string;
  name: string;
}
