import { createContext, useContext, useEffect, useState, type ReactNode, } from "react";
import type { Transaction } from "../types/transaction";
import type { TransactionContextType } from "../types/transaction-context";
import { transactionsService } from "../services/transactionsService";

export const TransactionContext = createContext(
    {} as TransactionContextType
)

type TransactionProviderProps = {
    children: ReactNode
}

export function TransactionProvider({children} : TransactionProviderProps){
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const totalIncome = transactions
        .filter(transaction => transaction.type === 'income')
        .reduce((sum, transaction) => {
            return sum + transaction.amount
        }, 0);

    const totalExpense = transactions
        .filter(transaction => transaction.type === 'expense')
        .reduce((sum, transaction) => {
            return sum + transaction.amount 
        },0);

    const balance = totalIncome - totalExpense

    async function loadTransactions(){
        try {
            setLoading(true)
            const data = await transactionsService.getTransactions()
            setTransactions(data)
        } catch (error) {
            console.error("Erro ao carregar transações")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadTransactions()
    }, [])

    async function addTransaction(transaction : Omit<Transaction, 'id'>){
        try {
            const data = await transactionsService.createTransaction(transaction)
            setTransactions(prev => [...prev, data])
        } catch (error) {
            console.error("Erro ao criar transação")
        }
    }

    async function deleteTransaction(id: string){
        try {
            await transactionsService.deleteTransaction(id)
            setTransactions(prev => prev.filter(transaction => transaction.id !== id))
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <TransactionContext.Provider value={{
            transactions, 
            addTransaction,
            deleteTransaction,
            loading,
            totalIncome, 
            totalExpense, 
            balance
        }}>
            {children}
        </TransactionContext.Provider>
    )
} 

export function useTransactions() {
    return useContext(TransactionContext)
}