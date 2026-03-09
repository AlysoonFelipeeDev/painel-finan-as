import { createContext, useContext, useEffect, useMemo, useState, type ReactNode, } from "react";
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
    const totalIncome = useMemo(() => {
        return transactions
            .filter(t => t.type === 'income')
            .reduce((sum, t) => sum + t.amount, 0);
    }, [transactions]) 

    const totalExpense = useMemo(() => {
        return transactions
            .filter(t => t.type === 'expense')
            .reduce((sum, t) => sum + t.amount, 0)
    }, [transactions])
    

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
            throw error
        }
    }

    async function deleteTransaction(id: string){
        try {
            await transactionsService.deleteTransaction(id)
            setTransactions(prev => prev.filter(transaction => transaction.id !== id))
        } catch (error) {
            console.error(error)
            throw error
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