import styled from "styled-components"
import type { SummaryData } from "../types/summary"

export default function SummaryCard() {
    const summaries: SummaryData[] = [
        {title: 'Receitas', value: 'R$7,500', type: 'income', percentage: '+12%'},
        {title: 'Despesas', value: 'R$2,500', type: 'expenses', percentage: '+8%'},
        {title: 'Saldo Líquido', value: 'R$5,500', type: 'netBalance', percentage: '+12%'},
        {title: 'Crescimento', value: '18%', type: 'growth', percentage: "^"},
    ]
    return (
        <>
            {summaries.map(summary => 
                <ContainerSummary>
                    <Title>{summary.title}</Title>
                    <Value>
                        {summary.value} 
                    <Percentage>{summary.percentage}</Percentage></Value>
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
const Percentage = styled.div`
    font-size: 0.5em;
    margin-left: 5px;
`