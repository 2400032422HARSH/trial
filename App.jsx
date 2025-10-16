//import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
//import './App.css'

import { BrowserRouter } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
function App() {
 
  return (
    <div>
     <h1>React Navbar Bar</h1>
     <BrowserRouter>
      <Navbar/>

      </BrowserRouter>
    </div>
  )
}

export default App
