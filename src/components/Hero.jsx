import Icon from './Icon.jsx';
import { phones, site } from '../data/site.js';

function LineCard({ line, icon, color }) {
  return (
    <a className="line-card" href={`tel:${line.tel}`}>
      <span className={`line-icon ${color}`}><Icon name={icon} /></span>
      <span><small>{line.label}</small><strong>{line.display}</strong></span>
      <Icon name="phone" className="arrow" />
    </a>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div>
          <span className="eyebrow"><span className="dot" />Home healthcare in {site.city}</span>
          <h1>
            Expert <span className="hl">wound care</span> and nursing, <span className="hl-green">at home</span>.
          </h1>
          <p className="hero-lead">
            Our trained nurses and physiotherapists come to your home for wound dressing, bed sore care,
            post-surgery recovery and rehabilitation. Every treatment follows your doctor's advice, so your
            family gets proper care without repeated hospital trips.
          </p>

          <div className="hero-actions">
            <a href="#book" className="btn btn-primary">Book a Home Visit <Icon name="arrow" /></a>
            <a href="#services" className="btn btn-outline">View Our Services</a>
          </div>

          <ul className="hero-assurances">
            <li><Icon name="shield" />Trained nursing staff</li>
            <li><Icon name="clipboard" />As per doctor's advice</li>
            <li><Icon name="rupee" />Clear pricing</li>
          </ul>
        </div>

        <aside className="hero-card" aria-label={`Contact ${site.name}`}>
          <div className="hero-card-head">
            <h2>Speak to our care team</h2>
            <p>Tell us about the patient and we'll arrange the right nurse or therapist.</p>
          </div>
          <div className="hero-card-body">
            <LineCard line={phones.nursing} icon="medical" color="blue" />
            <LineCard line={phones.physio} icon="activity" color="green" />
            <div className="fee-row">
              <span>Home visit fee</span>
              <strong>{site.visitFee}</strong>
            </div>
            <a href="#book" className="btn btn-whatsapp btn-block"><Icon name="chat" />Book on WhatsApp</a>
          </div>
        </aside>
      </div>
    </section>
  );
}
