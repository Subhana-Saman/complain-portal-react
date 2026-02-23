import { BrowserRouter , Route , Routes } from 'react-router-dom';
import './App.css';
import Admin from './pages/Admin';
import Complain from './pages/Complain';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Mycomplain from './pages/Mycomplain';
import SignUp from './pages/SignUp';

export default function App(){


  return(
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Login/>}/>
      <Route path='/signup' element={<SignUp/>}/>
      <Route path='/dashboard' element={<Dashboard/>}/>
      <Route path='/complain' element={<Complain/>}/>
      <Route path='/mycomplain' element={<Mycomplain/>}/>
      <Route path='/admin' element={<Admin/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}