import React, { useState } from 'react'
import AddTask from './component/AddTask'
import NavBar from './component/NavBar'
import ListTask from './component/ListTask'
import { BrowserRouter, Routes, Route, Links, Link, Navigate } from "react-router";
import Update from './component/Update';
import Register from './component/Register';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import Dashboard from './pages/Dashboard';
import Header from './component/Header';
import Profile from './component/Profile';
import DashTask from './component/DashTask';
import Mainlayout from '../src/Mainlayout.jsx/Mainlayout';
function App() {
 
  return (
    <>
   
<Routes>
  <Route path='/' element={<LoginPage/>}/>
  <Route path='/signup' element={<SignupPage/>}/>
</Routes>
  

  <Routes>
    <Route  element={<Mainlayout />}>
      <Route path='/dashTask' element={<DashTask/>} />
    </Route>
  </Routes>


    </>
  )
}

export default App
