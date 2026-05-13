import { useState } from 'react'
import '../styles/ContactForm.css'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData)
    setSubmitted(true)
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', message: '' })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <section id="contact" className="contact-form">
      <div className="container">
        <div className="contact-wrapper">
          <div className="contact-info">
            <h2>Get Your Free Consultation & Quote</h2>
            <p>
              Ready to scale your e-commerce business? Our team of experts is here to help you succeed. 
              Contact us today for a personalized consultation.
            </p>
            
            <div className="contact-details">
              <div className="detail-item">
                <span className="icon">📍</span>
                <div>
                  <h4>Mailing Address</h4>
                  <p>San Diego, CA 92101</p>
                </div>
              </div>
              
              <div className="detail-item">
                <span className="icon">📞</span>
                <div>
                  <h4>Phone</h4>
                  <p><a href="tel:+13239823192">+1 (323) 982-3192</a></p>
                </div>
              </div>
              
              <div className="detail-item">
                <span className="icon">✉️</span>
                <div>
                  <h4>Email</h4>
                  <p><a href="mailto:info@possifyautomation.com">info@possifyautomation.com</a></p>
                </div>
              </div>
            </div>
          </div>

          <div className="form-container">
            {submitted ? (
              <div className="success-message">
                <h3>Thank You!</h3>
                <p>We'll get back to you shortly with your free consultation details.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Your Phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <textarea
                    name="message"
                    placeholder="Tell us about your e-commerce goals..."
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <div className="checkbox">
                  <input type="checkbox" id="privacy" required />
                  <label htmlFor="privacy">
                    I have read and accept the privacy policy
                  </label>
                </div>

                <button type="submit" className="submit-btn">
                  Get Free Consultation
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
