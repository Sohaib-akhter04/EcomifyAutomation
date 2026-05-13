import '../styles/SuccessStories.css'

const successStories = [
  {
    id: 1,
    title: 'Amazon FBA Success',
    platform: 'Amazon',
    revenue: '$50,000+',
    description: 'Client grew to $50K monthly revenue using our Amazon FBA wholesale strategy.'
  },
  {
    id: 2,
    title: 'Shopify Store Launch',
    platform: 'Shopify',
    revenue: '$35,000+',
    description: 'Established a profitable Shopify dropshipping store generating consistent sales.'
  },
  {
    id: 3,
    title: 'TikTok Shop Expansion',
    platform: 'TikTok Shop',
    revenue: '$25,000+',
    description: 'Early entry into TikTok marketplace resulted in rapid growth and sales.'
  },
  {
    id: 4,
    title: 'Multi-Channel Growth',
    platform: 'Walmart',
    revenue: '$40,000+',
    description: 'Successfully scaled across multiple platforms with our integrated approach.'
  }
]

export default function SuccessStories() {
  return (
    <section id="success" className="success-stories">
      <div className="container">
        <h2>Success Stories</h2>
        <p className="section-subtitle">
          Proof of our research-based strategies helping businesses succeed
        </p>
        <div className="stories-grid">
          {successStories.map(story => (
            <div key={story.id} className="story-card">
              <div className="story-header">
                <span className="platform-badge">{story.platform}</span>
                <div className="revenue">{story.revenue}</div>
              </div>
              <h3>{story.title}</h3>
              <p>{story.description}</p>
              <a href="#contact" className="view-story">View Full Story</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
