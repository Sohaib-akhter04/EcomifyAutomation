import '../styles/Testimonials.css'

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Amazon Seller',
    rating: 5,
    text: 'Possify Automation transformed my Amazon business. The guidance and support were exceptional. I went from struggling to $30K/month revenue!'
  },
  {
    id: 2,
    name: 'Mike Chen',
    role: 'Shopify Store Owner',
    rating: 5,
    text: 'The team helped me launch my Shopify store and scale it to profitability in just 6 months. Their strategies are proven and effective.'
  },
  {
    id: 3,
    name: 'Lisa Rodriguez',
    role: 'Multi-Channel Seller',
    rating: 5,
    text: 'I was overwhelmed managing multiple platforms. Possify simplified everything and helped me consolidate my operations efficiently.'
  },
  {
    id: 4,
    name: 'David Park',
    role: 'TikTok Shop Entrepreneur',
    rating: 5,
    text: 'Getting into TikTok Shop seemed intimidating, but their team made it seamless. Highly recommend for anyone looking to scale!'
  }
]

const StarRating = ({ rating }) => (
  <div className="stars">
    {[...Array(rating)].map((_, i) => (
      <span key={i}>⭐</span>
    ))}
  </div>
)

export default function Testimonials() {
  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <h2>Customer Feedback</h2>
        <p className="section-subtitle">
          What our clients have to say about working with us
        </p>
        <div className="testimonials-grid">
          {testimonials.map(testimonial => (
            <div key={testimonial.id} className="testimonial-card">
              <StarRating rating={testimonial.rating} />
              <p className="testimonial-text">"{testimonial.text}"</p>
              <div className="testimonial-author">
                <h4>{testimonial.name}</h4>
                <p>{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
