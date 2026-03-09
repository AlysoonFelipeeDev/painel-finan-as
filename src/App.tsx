import { Toaster } from "react-hot-toast"
import AppLayout from "./layout/AppLayout"
import { GlobalStyles } from "./styles/GlobalStyles"

function App() {
  return (
    <>
      <GlobalStyles/>
      <Toaster position="top-center" />
      <AppLayout/>
    </>
  )
}

export default App
