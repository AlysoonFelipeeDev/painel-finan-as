import styled from 'styled-components'
import Sidebar from './Sidebar'
import Header from './Header'

type AppLayoutProps = {
    children: React.ReactNode
}

export default function AppLayout({children} : AppLayoutProps){
    return (
        <Container>
            <Sidebar/>
            <MainContent>
                <Header/>
                {children}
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