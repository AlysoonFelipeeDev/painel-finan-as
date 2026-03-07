import styled from "styled-components"
import type { SummaryData } from "../types/summary"
import { useTransactions } from "../context/TransactionContext"
import { formatCurrency } from "../utils/formartCurrency"

export default function SummaryCard() {
    const { totalIncome , totalExpense, balance} = useTransactions()
    const summaries: SummaryData[] = [
        {title: 'Saldo Líquido', value: balance },
        {title: 'Receitas', value: totalIncome },
        {title: 'Despesas', value: totalExpense },
    ]
    return (
        <>
            {summaries.map(summary => 
                <ContainerSummary>
                    <Title>{summary.title}</Title>
                    <Value>
                        {formatCurrency(summary.value)} 
                    </Value>
                </ContainerSummary>
            )}
        </>
    )
}

const ContainerSummary = styled.div`
    display: flex;
    flex-direction: column;
    background-color: #fff;
    border-radius: 10px;
    padding: 10px;
    box-shadow: 0 4px 6px rgba(65, 5, 5, 0.05);
`
const Title = styled.h1`
    font-size: 1em;
`
const Value = styled.p`
    display: flex;
    align-items: center;
    margin-top: 10px;
    font-size: 1.5em;
`
