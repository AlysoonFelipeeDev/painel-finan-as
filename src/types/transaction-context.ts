import type { Transaction } from "./transaction"

export type TransactionContextType = {
    transactions: Transaction[];
    addTransaction: (transaction: Transaction) => void;
    deleteTransaction: (id: string) => void
}