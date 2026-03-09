import { useState } from "react";
import type { Transaction } from "../types/transaction";

export function useTransacationFilters(transactions: Transaction[]) {
    const [filter, setFilter] = useState<'all' | 'income' | 'expense'>("all");
    const [currentPage, setCurrentPage] = useState<number>(0);
    const itemsPerPage = 5;

    const filteredTransactions = transactions.filter((transaction) => {
        if (filter === 'all') return true;
        return transaction.type === filter;
    });

    const displayedTransactions = filteredTransactions.slice(
        currentPage * itemsPerPage,
        (currentPage + 1) * itemsPerPage
    );


    const handleFilterChange = (newFilter: 'all' | 'income' | 'expense') => {
        setFilter(newFilter);
        setCurrentPage(0); 
    };

    return {
        filter,
        setFilter: handleFilterChange,
        currentPage,
        setCurrentPage,
        displayedTransactions,
        filteredTransactions,
        itemsPerPage
    };
}