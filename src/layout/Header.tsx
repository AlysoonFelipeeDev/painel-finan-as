import styled from "styled-components"

type HeaderProps = {
    onOpenModal: () => void
}

export default function Header({onOpenModal} : HeaderProps) {
    return (
        <>
        <Container>
            <p>Olá, João</p>
            <p>João Almeida</p>
        </Container>
        <Separator/>
        <Container>
            <Title>FinOps Plataforma</Title>
            <AddTransaction onClick={onOpenModal}>+ Nova Transação</AddTransaction>
        </Container>
        </>
    )
}

const Container = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 20px 20px 0px 20px;
    p {
        font-size: 1.1em;
        font-weight: 600;
    }
`

const Separator = styled.div`
    border: 1px solid rgba(65, 5, 5, 0.05);;
    margin: 10px 20px;
`

const AddTransaction = styled.button`
    cursor: pointer;
    background-color: #2C69B2;
    border: none;
    color: #FFFF;
    padding: 10px;
    border-radius: 10px;
`

const Title = styled.h1 `
    font-size: 1.5em;
    font-weight: 600;
`
