import styled from "styled-components"
import { ChartBarIcon, ChartLineUpIcon, CreditCardIcon, GearIcon, PowerIcon, UserIcon } from "@phosphor-icons/react";

export default function Sidebar() {
    return (
        <Container>
            <Title>FinOps Plataforma</Title>
            <Options>
                <Option>
                    <Icons>
                        <ChartLineUpIcon size={24} />
                    </Icons> 
                    Visão Geral
                </Option>
                <Option><Icons><CreditCardIcon size={24}/></Icons> Transações</Option>
                <Option><Icons><UserIcon size={24}/></Icons>Clientes</Option>
                <Option><Icons><ChartBarIcon size={24}/></Icons> Relatórios</Option>
                <Option><Icons><GearIcon size={24}/></Icons> Configurações</Option>
            </Options>
            <Logout>
                <p>
                    <Icons>
                        <PowerIcon size={24} color="red"/>
                    </Icons> 
                    Sair
                </p>
            </Logout>
        </Container>
    )
}

const Container = styled.div`
    background-color: #4D6890;
    grid-column: 1;
    position: relative;
`

const Title = styled.h1`
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 20px;
    color: #FFF;
    font-size: 1.5em;
`
const Options = styled.ul`
    display: flex;
    flex-direction: column;
    margin-top: 30px;
    width: 100%;
`
const Option = styled.li`
        display: flex;
        align-items: center;
        padding: 10px 10px 10px 30px;
        color: #FFF;
        cursor: pointer;
        width: 100%;
        transition: background-color 0.2s ease-in-out;
        &:hover {
        background-color: #29446A;
    }
`

const Logout = styled.button`
    display: flex;
    position: absolute;
    bottom: 10px;
    border: none;
    width: 100%;
    padding: 10px;
    cursor: pointer;
    background-color: #3C557D;
    transition: background-color 0.2s ease-in-out;
    p{
        display: flex;
        align-items: center;
        margin-left: 20px;
        color: #fff;
    } &:hover {
        background-color: #29446A;
    }
`

const Icons = styled.div`
    margin-right: 10px;
`