import { useState } from "react"
import { useTransactions } from "../context/TransactionContext"
import { formatCurrency } from "../utils/formartCurrency"
import styled from "styled-components"
import { CaretCircleLeftIcon, CaretCircleRightIcon, TrashIcon } from "@phosphor-icons/react"
import toast from "react-hot-toast"
import Swal from "sweetalert2"

export default function TransactionList(){
    const { transactions, loading, deleteTransaction } = useTransactions()
    const [filter, setFilter] = useState<'all' | 'income' | 'expense'>("all")
    const [currentPage, setCurrentPage] = useState<number>(0)
    const itemsPage = 5
    const filteredTransactions = 
    filter === 'all' 
    ? transactions 
    : filter === 'income'
    ? transactions.filter(transaction => transaction.type === 'income')
    : transactions.filter(transaction => transaction.type === 'expense')
    const displayedTransactions = filteredTransactions.slice(currentPage * itemsPage, (currentPage +1) * itemsPage)

    async function handleDelete(id: string){
        const result = await Swal.fire({
            title: "Remover transação?",
            text: "Essa ação não pode ser desfeita.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Sim, remover",
            cancelButtonText: "Cancelar"
        })

        if (result.isConfirmed) {
            deleteTransaction(id)
            toast.success("Transação removida")
        }
    }

    if (loading) return <p>Carregando...</p>
    if(filteredTransactions.length === 0) return <p>Ainda não foram adicionados transações</p> 

    return (
        <>
            <TableContainer>
            <FilterContainer>
                <Choices 
                    className={filter === 'all' ? 'active' : ''} 
                    onClick={() => setFilter('all')}    
                >
                    Transações
                </Choices> 
                <Choices 
                    className={filter === 'income' ? 'active' : ''}
                    onClick={() => setFilter('income')}
                >
                    Receitas
                </Choices> 
                <Choices
                    className={filter === 'expense' ? 'active' : ''} 
                    onClick={() => setFilter('expense')}
                >
                    Despesas
                </Choices> 
            </FilterContainer>
                <Table>
                    <thead>
                        <tr>
                            <th>Descrição</th>
                            <th>Tipo</th>
                            <th>Data</th>
                            <th>Valor</th>
                        </tr>
                    </thead>
                    <tbody>
                        {displayedTransactions.map(transaction =>
                            <TableRow
                            key={transaction.id}
                            style={{color: transaction.type === 'income' ? 'green' : 'red'}}
                            >
                                <td>{transaction.description}</td>
                                <td>
                                    <StatusTag type={transaction.type as 'income' | 'expense'}>
                                        {transaction.type === 'income' ? 'Receita' : 'Despesa'}
                                    </StatusTag>
                                </td>
                                <td>{transaction.date}</td>
                                <td style={{ color: transaction.type === 'income' ? "#198f69" : "#d11d1d" }}> 
                                    {formatCurrency(transaction.amount)}
                                </td>

                                    <td>
                                        <DeleteButton
                                            onClick={() => handleDelete(transaction.id)}
                                        >
                                            <TrashIcon size={17}/>
                                        </DeleteButton>
                                    </td>
                            </TableRow>
                        )}
                    </tbody>
                </Table>
                    <Arrows>
                        <Next 
                            disabled={currentPage === 0} 
                            onClick={() => setCurrentPage(currentPage - 1)}
                        >
                            <CaretCircleLeftIcon size={17}/>
                        </Next>

                        <span>Página {currentPage + 1}</span>

                        <Next 
                            disabled={(currentPage + 1) * itemsPage >= filteredTransactions.length} 
                            onClick={() => setCurrentPage(currentPage + 1)}
                        >
                            <CaretCircleRightIcon size={17}/>
                        </Next>
                    </Arrows>
            </TableContainer>
        </>
    )
}

const FilterContainer = styled.div`
    background-color: #e4e4e4;
    padding: 5px;
    border-radius: 12px 12px 0 0;
    margin-bottom: 10px
`

const Choices = styled.button `
    padding: 10px;
    border: none;
    border-radius: 5px;
    margin-right: 10px;
    background-color: #e4e4e4;
    color: #717A89;
    cursor: pointer;
    transition: background-color 0.2s;
    &:hover {
        background-color: #2A66AF;
        color: #fff;
    } &.active {
        background-color: #2A66AF;
        color: #fff
    }
`

const TableContainer = styled.div`
    border-radius: 12px;
    background-color: #fff;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
`

const Table = styled.table`
    width: 100%;
    margin: 0  5px;
    border-collapse: collapse;
    text-align: left;
    th {
        color: #888;
        font-size: 0.85rem;
        font-weight: 600;
        text-transform: uppercase;
        padding: 12px 15px;
        border-bottom: 2px solid #f8f9fa;
    }
    td {
        padding: 15px;
        border-bottom: 1px solid #f8f9fa;
        font-size: 0.95rem;
        color: #333;

    }
`

const StatusTag = styled.span<{type: 'income' | 'expense'}>`
    background-color: ${props => props.type === 'income' ? "#E5EEF2":"#F3E6E6"};
    color:${props => props.type === 'income' ? "#3F686B":"#A45357"};
    border-radius: 5px;
    padding: 5px 8px;
    box-shadow: 0 4px 6px rgba(65, 5, 5, 0.05);
`

const Next = styled.button`
    border: none;
    cursor: pointer;
    background-color: #fff;
`

const Arrows = styled.div`
    display: flex; 
    justify-Content: center;
    align-items: center;
    gap: 10px;
    margin-top: 20px;
`

const DeleteButton = styled.button`
opacity: 0;
border: none;
cursor: pointer;
background-color: #fff;
margin-left: 20px
`

const TableRow = styled.tr`
    &:hover {
        background: #f5f7fa;
    }&:hover ${DeleteButton} {
        opacity: 1;
    }
`