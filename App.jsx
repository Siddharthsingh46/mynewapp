//import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
import './App.css'


import Header from './components/Header'  
import Footer from './components/Footer'

function App() {
 

  const y=[2024,2025,2026];

  const c={name:"Kiet",location:"Ghaziabad"};

  return (
    <>

     {/*<Header title="My React App" color="red" year="2025"/>
      <Footer year={y} company={c}/> */}

      <card>
        <h2> Demo children shivendra </h2>
        <p> This demo will take you to reach at the next level</p>
        <h2> product : </h2>
        <p>Description: </p>
        <p> Price:  </p>
      </card>
      
    </>
  )
}

export default App      ///It is necessary to get output      
