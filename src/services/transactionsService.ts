import type { Transaction } from "../types/transaction";
import { api } from "./api";

export const transactionsService = {
    
    async getTransactions(): Promise<Transaction[]>{
    const response = await api.get<Transaction[]>("/transactions")
    return response.data
    },

    async createTransaction(transaction: Omit<Transaction, 'id'>): Promise<Transaction> {
        const response = await api.post<Transaction>("/transactions", transaction)
        return response.data
    },

    async deleteTransaction(id: string) {
        await api.delete(`/transactions/${id}`)
    }

}

