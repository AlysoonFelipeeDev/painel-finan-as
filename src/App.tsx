import Dashboard from "./components/Dashboard"
import AppLayout from "./layout/AppLayout"
import { GlobalStyles } from "./styles/GlobalStyles"

function App() {
  return (
    <>
      <GlobalStyles/>
      <AppLayout>
        <Dashboard/>
      </AppLayout>

    </>
  )
}

export default App
