import { useState } from "react"
import { useTransactions } from "../context/TransactionContext"
import {v4 as uuidv4} from 'uuid'

export default function TransactionForm() {
    const { addTransaction } = useTransactions()
    const [title, setTitle] = useState<string>("")
    const [amount, setAmount] = useState<number>(0)
    const [type, setType] = useState<'income' | 'expense'>('income')

    function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        const newTransaction = {id: uuidv4(),title, amount, type}
        addTransaction(newTransaction)

        setTitle('')
        setAmount(0)
        setType('income')
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <label htmlFor="nome">Nome: </label>
                <input 
                    id="nome"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <label htmlFor="valor">Valor: </label>
                <input
                    id="valor" 
                    type="text" 
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                />
                <select 
                    value={type}
                    onChange={(e) => setType(e.target.value as 'income' | 'expense')}
                >
                    <option value='income'>Receita</option>
                    <option value='expense'>Despesa</option>
                </select>
                <button type="submit">Adicionar Transação</button>
            </form>
        </>
    )
}