import { useState } from 'react'

import PossifyLogo from '../assets/PossifyLogo.png'
import '../styles/Header.css'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="header">
      <div className="tagline-bar">
        <p>Powering Your E-Commerce Journey</p>
      </div>
      <div className="container">
        <div className="logo">
          <img src={PossifyLogo} alt="Possify Automation Logo" className="logo-img" height="48" />
        </div>
        <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
          ☰
        </button>
        <nav className={`nav ${isOpen ? 'open' : ''}`}>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#our-story">Our Story</a>
          <a href="#services">Services</a>
          <a href="#success">Success Stories</a>
          <a href="#affiliate">Affiliate</a>
          <a href="#contact">Contact Us</a>
          <a href="#connect" style={{lineHeight: 1.2, display: 'flex', flexDirection: 'column', alignItems: 'flex-start'}}>
            Connect With Us!<br />
            <span style={{fontWeight: 600}}>+1 123 982 3192</span>
          </a>
        </nav>
      </div>
    </header>
  )
}
