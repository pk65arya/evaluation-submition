import { useState } from 'react'
import {BrowserRouter as Router,Routes,Route,Navigate} from 'react-router-dom';
import Login from "./pages/Login"
import Boards from './pages/Boards';
import './App.css'

function App() {
const [token,setToken]=useState(localStorage.getItem('token'));
const handleLogin=(jwtToken)=>{
  localStorage.setItem('token',jwtToken);
  setToken(jwtToken);
};

const handleLogout=()=>{
  localStorage.removeItem('token');
  setToken(null);
}

  return (
    <Router>
      <Routes>
        {!token?(
        <>
        <Route path='/login' element={<Login onLogin={handleLogin}/>}></Route>
        <Route path='*' element={<Navigate to="/login"/>} />
        </>
        ):(
          <>
          <Route path='/boards' element={<Boards onLogout={handleLogout} />}/>
          <Route path='*' element={<Navigate to='/boards'/>} />
          </>
        )
        }
      </Routes>
    </Router>
  )
}

export default App
