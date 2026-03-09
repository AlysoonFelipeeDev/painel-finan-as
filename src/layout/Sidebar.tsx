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
                    <p>Visão Geral</p>
                </Option>
                <Option><Icons><CreditCardIcon size={24}/></Icons> <p>Transações</p></Option>
                <Option><Icons><UserIcon size={24}/></Icons><p>Clientes</p></Option>
                <Option><Icons><ChartBarIcon size={24}/></Icons> <p>Relatórios</p></Option>
                <Option><Icons><GearIcon size={24}/></Icons> <p>Configurações</p></Option>
            </Options>
            <Logout>
                <div>
                    <Icons>
                        <PowerIcon size={24} color="red"/>
                    </Icons> 
                    <p>Sair</p>
                </div>
            </Logout>
        </Container>
    )
}

const Container = styled.div`
    background-color: #4D6890;
    grid-column: 1;
    position: relative;
    p {
        @media (max-width: 900px) {
            display: none;
        }
    }
`

const Title = styled.h1`
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 20px;
    color: #FFF;
    font-size: 1.5em;

    @media (max-width: 900px) {
        display: none;
    }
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
    div{
        display: flex;
        align-items: center;
        margin-left: 20px;
        color: #fff;
        @media (max-width: 900px){
            margin-left: 10px;
        }
    } &:hover {
        background-color: #29446A;
    } p {
        @media (max-width: 900px) {
            display: none;
        }
    }
`

const Icons = styled.div`
    margin-right: 10px;
`