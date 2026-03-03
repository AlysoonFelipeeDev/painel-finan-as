import styled from "styled-components"

type HeaderProps = {
    onOpenModal: () => void
}

export default function Header({onOpenModal} : HeaderProps) {
    return (
        <>
        <Container>
            <div>Olá, João</div>
            <div>João Almeida</div>
        </Container>
        <Separator/>
        <Container>
            <div>FinOps Plataforma</div>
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
`

const Separator = styled.div`
    border: 1px solid black;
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