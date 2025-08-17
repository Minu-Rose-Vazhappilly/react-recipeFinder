import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Components/Header'
import Footer from './Components/Footer'
import LandingPage from './Pages/LandingPage'
import { Routes,Route } from 'react-router-dom';
import RecipePage from './Pages/RecipePage'

function App() {
  

  return (
    <>
     
     <Routes>
      <Route path='/' element={<LandingPage/>}></Route>
       <Route path="/recipe/:idMeal" element={<RecipePage />} />
     </Routes>
     <Footer/>
      
    </>
  )
}

export default App
