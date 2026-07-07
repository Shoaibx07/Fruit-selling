import React from 'react'
import Navbar from './NAVBAR/Navbar'
import Darkmode from './dark mode/Darkmode'
import Hero1 from './Hero-section/Hero1'
import Banner from './banner/Banner'
import Hero2 from './Hero-section/Hero2'
import Hero3 from './Hero-section/Hero3'
import Imagebanner from './imagebanner/Imagebanner'
import Footer from './footer1/Footer'





const App = () => {
  return (
    <div >
      <Navbar/>
      <Hero1/>
      <Banner/>
      <Hero2/>
      <Hero3/>
      <Imagebanner/>
  <Footer/>

    </div>
  )
}

export default App
