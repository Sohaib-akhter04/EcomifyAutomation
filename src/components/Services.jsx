import '../styles/Services.css'

const servicesList = [
  {
    id: 1,
    title: 'Amazon Wholesale FBA',
    description: 'Source products wholesale and leverage Amazon FBA for hassle-free fulfillment and scaling.'
  },
  {
    id: 2,
    title: 'Amazon Private Label',
    description: 'Build your own branded products on Amazon with our complete management support.'
  },
  {
    id: 3,
    title: 'Shopify Dropshipping',
    description: 'Launch and scale your Shopify store with dropshipping without holding inventory.'
  },
  {
    id: 4,
    title: 'Shopify Private Label',
    description: 'Create your branded Shopify store with exclusive private label products.'
  },
  {
    id: 5,
    title: 'TikTok Shop Automation',
    description: 'Tap into the lucrative TikTok marketplace with our complete automation strategy.'
  },
  {
    id: 6,
    title: 'Walmart Management',
    description: 'Expand to Walmart marketplace with expert account management and optimization.'
  },
  {
    id: 7,
    title: 'Etsy Store Automation',
    description: 'Grow your Etsy presence with automated marketing and inventory management.'
  },
  {
    id: 8,
    title: 'YouTube Automation',
    description: 'Build passive income through automated YouTube channel monetization strategies.'
  },
  {
    id: 9,
    title: 'Amazon 2-Step Dropshipping',
    description: 'Combine Amazon and dropshipping for maximum market reach and profit potential.'
  }
]

export default function Services() {
  return (
    <section id="services" className="services">
      <div className="container">
        <h2>Our Services</h2>
        <p className="section-subtitle">
          Comprehensive e-commerce solutions tailored to your business needs
        </p>
        <div className="services-grid">
          {servicesList.map(service => (
            <div key={service.id} className="service-card">
              <div className="service-icon">
                <span>{service.id}</span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="#contact" className="learn-more">Learn More →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
