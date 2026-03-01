import { useTransactions } from "../context/TransactionContext"
import { formatCurrency } from "../utils/formartCurrency"

export default function TransactionList(){
    const { transactions } = useTransactions()
    return (
        <>
            {transactions.length === 0 ?
                <p>Ainda não foram adicionados transações</p> 
                :
            <ul>
                {transactions.map(transaction => 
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