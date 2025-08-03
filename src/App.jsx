import React from 'react'
import { Route, Routes } from 'react-router-dom'
import MainRouter from './MainRouter'
import Home from './component/Home' 
import Courses from './component/Courses' 
import Admission from './component/Admission'
import Contact from './component/Contact'

const App = () => {
  return (
    <Routes >
      <Route  element={<MainRouter/>}>
      <Route path='/' element={<Home/>}/>
      <Route path='Courses' element={<Courses/>}/>
      <Route path='admission' element={<Admission/>}/>
      <Route path='contact' element={<Contact/>}/>
      </Route>
    </Routes>
  )
}

export default App