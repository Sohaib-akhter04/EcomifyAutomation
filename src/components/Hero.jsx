import { useState, useEffect } from 'react'
import '../styles/Hero.css'
import Dashboard from '../assets/Dashboard.png'
import MobileFrame from '../assets/mobile-fram.png'
import MobileFrame2 from '../assets/mobile-fram2.png'
import Stats1 from '../assets/stats-1.png'
import Stats2 from '../assets/stats-2.png'
import Stats3 from '../assets/stats-3.png'
import Stats4 from '../assets/stats-4.png'

export default function Hero() {
  const [currentStat, setCurrentStat] = useState(0)
  const stats = [Stats1, Stats2, Stats3, Stats4]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % stats.length)
    }, 4000) // Change image every 4 seconds to match animation
    return () => clearInterval(interval)
  }, [])
  return (
    <section id="home" className="hero">
      <div className="hero-content hero-flex">
        <div className="hero-text-col">
          <h2>
            Result-Oriented <br />
            E-Commerce <br />
            <span style={{ display: 'inline-block' }}>For All.</span>
          </h2>
          <div className="hero-dedication">We dedicate ourselves to achieving supreme results so you can relax and focus on true matters of import.</div>
          <a href="#contact" className="hero-connect-btn">Let's Connect</a>
        </div>
        <div className="hero-img-col">
          <div className="mobile-frame-container mobile-fram">
            <img src={MobileFrame} alt="Mobile frame desktop" className="mobile-frame-img" />
            <img src={stats[currentStat]} alt="Dashboard preview" className="dashboard-img-inside" />
          </div>
          <div className="mobile-frame-container mobile-fram2">
            <img src={MobileFrame2} alt="Mobile frame tablet" className="mobile-frame-img" />
            <img src={stats[currentStat]} alt="Dashboard preview" className="dashboard-img-inside" />
          </div>
        </div>
      </div>
    </section>
  )
}
