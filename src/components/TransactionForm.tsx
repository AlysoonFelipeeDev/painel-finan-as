import { useState } from "react"
import { useTransactions } from "../context/TransactionContext"
import styled from "styled-components"
import toast from "react-hot-toast"

type TransactionFormProps = {
    onCloseModal: () => void
}

export default function TransactionForm({onCloseModal} : TransactionFormProps) {
    const { addTransaction } = useTransactions()
    const [description, setDescription] = useState<string>("")
    const [amount, setAmount] = useState<string>("")
    const [type, setType] = useState<'income' | 'expense'>('income')
    const [date, setDate] = useState<string>('')
    const [erro, setErro] = useState<boolean>(false)

    async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
            setErro(false)
        if(!description || !amount || isNaN(Number(amount)) || !type || !date ) {
            return setErro(true)
        } 
        try {
            const newTransaction = {description, amount: Number(amount), type, date}
            await addTransaction(newTransaction)
            toast.success("Transação criada com sucesso!")
            
            setDescription('')
            setAmount("")
            setType('income')
            setDate("")
    
            onCloseModal()
            
        } catch (error) {
            toast.error("Não foi possível salavar a transação. Tente novamente!")
        }
    }

    return (
        <>
            <Form onSubmit={handleSubmit}>
                <label htmlFor="nome">Nome: </label>
                <input 
                    id="nome"
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
                <label htmlFor="valor">Valor: </label>
                <input
                    id="valor" 
                    type="text" 
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                />
                <select 
                    value={type}
                    onChange={(e) => setType(e.target.value as 'income' | 'expense')}
                >
                    <option value='income'>Receita</option>
                    <option value='expense'>Despesa</option>
                </select>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)}/>

                {erro && <Erro>Prencha todos os campos!</Erro>}

                <button type="submit">Adicionar Transação</button>
            </Form>
        </>
    )
}

const Form = styled.form`
    display: flex;
    flex-direction: column;
    label {
        margin-top: 10px;
    }
    input {
        margin-bottom: 10px;
        border-radius: 5px;
        border: 1px solid;
        padding: 5px;
    }
    select {
        margin-bottom: 10px
    }
    button {
        border: none;
        padding: 5px;
        border-radius: 10px;
        background-color: #4D6890;
        color: #FFF;
        cursor: pointer;
    }
`

const Erro = styled.p`
    color: red;
    margin-bottom: 10px;
`