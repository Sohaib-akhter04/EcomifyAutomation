import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import SuccessStories from './components/SuccessStories'
import Testimonials from './components/Testimonials'
import ContactForm from './components/ContactForm'
import AboutUs from './components/AboutUs'
import ProcessSection from './components/ProcessSection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <AboutUs />
      <ProcessSection />
      <Services />
      <SuccessStories />
      <Testimonials />
      <ContactForm />
      <Footer />
    </div>
  )
}

export default App
