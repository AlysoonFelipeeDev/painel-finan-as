import type { Transaction } from "./transaction"

export type TransactionContextType = {
    transactions: Transaction[];
    addTransaction: (transaction: Omit<Transaction, 'id'>) => Promise<void>;
    deleteTransaction: (id: string) => void;
    loading: boolean;
    totalIncome: number;
    totalExpense: number;
    balance: number
}