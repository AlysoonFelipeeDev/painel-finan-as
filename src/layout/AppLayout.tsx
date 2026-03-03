import styled from 'styled-components'
import Sidebar from './Sidebar'
import Header from './Header'
import { useState } from 'react'
import TransactionModal from './TransactionModal'
import TransactionList from '../components/TransactionList'
import SummaryCard from '../components/SummaryCard'

type AppLayoutProps = {
    children: React.ReactNode
}

export default function AppLayout({children} : AppLayoutProps){
    const [isModalOpen, setIsModalOpen] = useState(false)

    function onOpenModal(){
        setIsModalOpen(true)
    }

    function onCloseModal(){
        setIsModalOpen(false)
    }

    return (
        <Container>
            <Sidebar/>
            <MainContent>
                <ContainerHeader>
                    <Header onOpenModal={onOpenModal}/>
                </ContainerHeader>
                <ContainerData>
                    <SummaryCard/>
                </ContainerData>
                <ContainerDashboard><TransactionList/></ContainerDashboard>
                <TransactionModal isOpen={isModalOpen} onCloseModal={onCloseModal}/>
            </MainContent>
        </Container>
    )
}

const Container = styled.div`
    display: grid;
    grid-template-columns: 240px 1fr;
    height: 100vh
`
const MainContent = styled.div`
    display: grid; 
    grid-template-rows: 110px 90px 1fr ;
    gap: 10px;
`

const ContainerHeader = styled.div`
`

const ContainerData = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr;
    margin: 10px 20px;
    gap: 10px;
`

const ContainerDashboard = styled.div`
    border: 1px solid;
    margin: 10px 20px;
`