import { useState } from 'react'

import './App.css'
import Nav from './Component/Nav/Nav'
import Home from './Component/Home/Home' 
import About from './Component/About/About'
import Project from './Component/Projects/Project'
import Skills from './Component/Skills/Skill'
import Contact from './Component/Contact/Contact'

function App() {
  

  return (
    <>
     <Nav/>
     <Home/>
     <About/>
     <Project/>
     <Skills/>
     <Contact/>
    </>
  )
}

export default App
