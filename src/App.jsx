import './App.css'
import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import { AuthProvider } from './context/AuthContext'

function App() {

  return (
    <BrowserRouter>

      {/* auth context data can be used in the wrapped components as it is stored in global store*/}
      <AuthProvider>
        <AppRoutes />
      </AuthProvider >

    </BrowserRouter>
  )
}

export default App
