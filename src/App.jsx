import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from "./header"
import Klikov from "./Klikov"
import Instagram from "./Instagram"
import Otziv from "./Otziv"
import Skidki from "./Skidki"
import Chastiy from "/Chastiy"
import Footer from "/Footer"

function App() {

  return <div className='px-4 md:px-[80px]'>
    <Header/>
    <Klikov/>
    <Instagram/>
    <Otziv/>
    <Skidki/>
    <Chastiy/>
    <Footer/>
  </div>
}

export default App
