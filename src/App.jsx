import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import NavbarPartida from './components/NavbarPartida'
import NavbarPrincipal from './components/NavbarPrincipal'
import NavbarUsuario from './components/NavbarUsuario'

import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Partida from './pages/Partida'
import HomeLog from "./pages/HomeLog"


function App() {

  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={         <> <NavbarPrincipal /> <Home /> </>} />
          <Route path="/login" element={    <> <Login /> </>} />
          <Route path="/register" element={ <> <Register /> </>} />
          <Route path="/home" element={<> <NavbarUsuario /><HomeLog /> </>} />
          <Route path="/partida" element={  <> <NavbarPartida /> <Partida /> </>} />
        </Routes>
      </Router>

    </>
  )
}

export default App
