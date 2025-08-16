
import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './screen/Home'

const App = () => {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>}/>
      {/* <Route path='/landing' element={<LandingPage/>}/> */}
    </Routes>
    </BrowserRouter>
  )
}

export default App
