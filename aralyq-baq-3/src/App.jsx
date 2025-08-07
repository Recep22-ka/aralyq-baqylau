import { BrowserRouter, Route, Routes, useParams  } from 'react-router-dom'
import { useState } from 'react'
import './App.css'
import './components/NavBar'
import './pages/AboutPage'
import './pages/HomePage'


function App() {

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element='HomePage'/> 
      <Route path='/about' element='AboutPage'/>
      <Route path='/users' element='Users'/>
    </Routes>
    </BrowserRouter>
    </>
  )
}



export default App
