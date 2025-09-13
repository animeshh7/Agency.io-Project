import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustedBy from './components/TrustedBy'
import Services from './components/Services'
import OurWork from './components/OurWork'
import Teams from './components/Teams'
import ContactUs from './components/ContactUs'
import {Toaster} from 'react-hot-toast'
import Footer from './components/Footer'

const App = () => {

  const[theme, setTheme] = useState(localStorage.getItem('theme') ? localStorage.getItem('theme') : 'light')

  return (
    <div className={`${theme === 'dark' ? 'bg-black' : ''}`}>
      <Toaster />
      <Navbar theme={theme} setTheme={setTheme}/>
      <Hero theme={theme}/>
      <TrustedBy theme={theme}/>
      <Services theme={theme}/>
      <OurWork theme={theme}/>
      <Teams theme={theme}/>
      <ContactUs theme={theme}/>
      <Footer theme={theme}/>

    </div>
  )
}

export default App