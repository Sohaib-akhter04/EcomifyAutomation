import '../styles/AboutUs.css'
import TradeWheelImage from '../assets/tradewheel01397.png'

export default function AboutUs() {
  return (
    <section id="about" className="about-us">
      <div className="about-container">
        <div className="about-content">
          <h2>ABOUT <span>US</span></h2>
          
          <p>
            With a sincere commitment to empowering your business with a profitable internet presence, Ecomify Automation stands as a leading force in e-commerce solutions that are designed to amplify customer engagement and maximize revenue.
          </p>

          <p>
            Backed by over five years of industry experience, we have constructed reliable collaborations with clients striving for digital growth and success.
          </p>

          <p>
            With a global footprint spanning the USA, UAE, Pakistan, and China, we provide a diverse suite of e-commerce services that are shaped to support businesses across a broad spectrum of industries.
          </p>

          <a href="#services" className="discover-btn">DISCOVER MORE →</a>
        </div>

        <div className="about-image">
          <img src={TradeWheelImage} alt="Ecomify Team" />
        </div>
      </div>
    </section>
  )
}
