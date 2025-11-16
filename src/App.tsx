import { useState } from 'react'
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import './App.css'
import Analystic from './components/Analystic';
import Newsletters from './components/Newsletters';
import Cards from './components/Cards';
import Footer from './components/Footer';

function App() {

  return (
    <div className="">
      <Navbar />
      <Hero />
      <Analystic />
      <Newsletters />
      <Cards />
      <Footer />
    </div>
  )

}

export default App
