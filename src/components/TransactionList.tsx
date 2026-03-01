import { useState } from "react"
import { useTransactions } from "../context/TransactionContext"
import { formatCurrency } from "../utils/formartCurrency"

export default function TransactionList(){
    const { transactions } = useTransactions()
    const [filter, setFilter] = useState<'all' | 'income' | 'expense'>("all")
    const filteredTransactions = 
        filter === 'all' 
            ? transactions 
            : filter === 'income'
            ? transactions.filter(transaction => transaction.type === 'income')
            : transactions.filter(transaction => transaction.type === 'expense')

    return (
        <>
            <button onClick={() => setFilter('all')}>Transações</button>
            <button onClick={() => setFilter('income')}>Receitas</button>
            <button onClick={() => setFilter('expense')}>Despesas</button>
            {filteredTransactions.length === 0 ?
                <p>Ainda não foram adicionados transações</p> 
                :
            <ul>
                {filteredTransactions.map(transaction => 
                    <li 
                    key={transaction.id}
                    style={{color: transaction.type === 'income' ? 'green' : 'red'}}
                    >
                        {transaction.title} 
                        {formatCurrency(transaction.amount)}
                    </li>
                )}
            </ul>

            }
        </>
    )
}