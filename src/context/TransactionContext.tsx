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
    const [transactions, setTransactions] = useState<Transaction[]>([])
    const [loading, setLoading] = useState<boolean>(false)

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