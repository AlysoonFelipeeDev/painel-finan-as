import { createContext, useContext, useState, type ReactNode, } from "react";
import type { Transaction } from "../types/transaction";
import type { TransactionContextType } from "../types/transaction-context";

export const TransactionContext = createContext(
    {} as TransactionContextType
)

type TransactionProviderProps = {
    children: ReactNode
}

export function TransactionProvider({children} : TransactionProviderProps){
    const [transactions, setTransactions] = useState<Transaction[]>([])

    function addTransaction(transaction : Transaction){
        setTransactions([...transactions, transaction])
    }

    function deleteTransaction(id: string){
        const updateTransactions = transactions.filter(transaction => transaction.id !== id)
        setTransactions(updateTransactions)
    }
    return (
        <TransactionContext.Provider value={{
            transactions, 
            addTransaction,
            deleteTransaction
        }}>
            {children}
        </TransactionContext.Provider>
    )
} 

export function useTransactions() {
    return useContext(TransactionContext)
}