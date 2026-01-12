import React from 'react'
import { BrowserRouter, Routes, Route, Links, Link, Navigate } from "react-router";
import AddTask from './AddTask';
import ListTask from './ListTask';
import Update from './Update';
import Register from './Register';
import Login from './Login';
import LoginPage from '../pages/LoginPage';
import SignupPage from '../pages/SignupPage';
import Dashboard from '../pages/Dashboard';

function NavBar() {
  return (
   <>
    <Routes>
      
     
      <Route path='/dashboard' element={<Dashboard/>}/>
      <Route path='/signup' element={<SignupPage/>}/>
      <Route path='/' element={<LoginPage/>}/>
  
    </Routes>

  
   </>
  )
}

export default NavBar
