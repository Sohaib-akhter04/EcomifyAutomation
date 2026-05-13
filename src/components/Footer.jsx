import '../styles/Footer.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Navigation</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#success">Success Stories</a></li>
              <li><a href="#testimonials">Testimonials</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Done For You Services</h4>
            <ul>
              <li><a href="#services">Amazon Wholesale FBA</a></li>
              <li><a href="#services">Amazon Private Label</a></li>
              <li><a href="#services">Shopify Dropshipping</a></li>
              <li><a href="#services">TikTok Shop</a></li>
              <li><a href="#services">Walmart Management</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Legal</h4>
            <ul>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
              <li><a href="#refund">Refund Policy</a></li>
              <li><a href="#faqs">FAQs</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="#facebook" title="Facebook">f</a>
              <a href="#instagram" title="Instagram">📷</a>
              <a href="#twitter" title="Twitter">𝕏</a>
              <a href="#linkedin" title="LinkedIn">in</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Possify Automation. All Rights Reserved.</p>
          <p>Relax as we handle the details. Enjoy the perks hassle-free.</p>
        </div>
      </div>
    </footer>
  )
}
