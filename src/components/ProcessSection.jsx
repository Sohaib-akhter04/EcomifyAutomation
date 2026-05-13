import '../styles/ProcessSection.css'
import ProcessImage from '../assets/process-image.png'

export default function ProcessSection() {
  return (
    <section className="process-section">
      <div className="process-inner">
        <div className="process-label">Our Easy process</div>
        <div className="process-image-wrap">
          <img src={ProcessImage} alt="Process illustration" />
        </div>
      </div>
    </section>
  )
}
