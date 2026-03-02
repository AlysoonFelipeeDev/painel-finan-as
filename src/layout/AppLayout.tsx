import styled from 'styled-components'
import Sidebar from './Sidebar'
import Header from './Header'
import { useState } from 'react'
import TransactionModal from './TransactionModal'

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
                <Header onOpenModal={onOpenModal}/>
                {children}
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

`
