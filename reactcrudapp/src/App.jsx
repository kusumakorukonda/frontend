//import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
//import './App.css'


import { BrowserRouter as Router } from "react-router-dom"
import NavBar from "./pages/NavBar"
function App() {
  

  return (
    <div>
      <h2 style={{textAlign:"center"}}>React with Spring Boot CRUD Operations</h2>
     <Router>
      <NavBar/>
     </Router>



    </div>
  ) 
}

export default App
