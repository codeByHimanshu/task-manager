
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Login from './pages/Login'
import { BrowserRouter, Route, Router,Routes } from 'react-router-dom'
import AdminDashboard from './pages/AdminDashboard'
import UserDashboard from './pages/UserDashboard'
import Register from './pages/Register'

function App() {
 
  return (
    <>

   
      <Routes>
    {/* <Router> */}
        <Route path='/' element={<Login />} />
        <Route path='/register' element={<Register />} />

        <Route path='/admin' element={<AdminDashboard />} />
        <Route path='/user' element={<UserDashboard />} />

       
    {/* </Router> */}
      </Routes>
 
    </>
  )
}

export default App
