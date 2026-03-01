import { useTransactions } from "../context/TransactionContext"
import {formatCurrency } from "../utils/formartCurrency"

export default function Dashboard() {
    const {transactions} = useTransactions()
    const incomeTransactions = transactions.filter(transaction => transaction.type === 'income')
    const expenseTransactions = transactions.filter(transaction=> transaction.type === 'expense')
    const totalIncome = incomeTransactions.reduce((sum, transaction ) => {
        return sum + transaction.amount
    }, 0)
    const totalExpense = expenseTransactions.reduce((sum, transaction) => {
        return sum + transaction.amount
    }, 0)
    const balance = totalIncome - totalExpense

    return (
        <>
            <div>
                <h3>Saldo : {formatCurrency(balance)} </h3>
            </div>
        </>
    )
}