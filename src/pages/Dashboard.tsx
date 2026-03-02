import TransactionList from "../components/TransactionList"
import { useTransactions } from "../context/TransactionContext"
import {formatCurrency } from "../utils/formartCurrency"

export default function Dashboard() {
    const {transactions} = useTransactions()
    const balance = transactions.reduce((sum, transaction) => {
        return sum + transaction.amount
    }, 0)
    
    return (
        <>
            <div>
                <h3>Saldo : {formatCurrency(balance)} </h3>
            </div>
            <TransactionList/>
        </>
    )
}