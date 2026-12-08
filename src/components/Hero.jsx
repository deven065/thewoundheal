import Icon from './Icon.jsx';
import { areas, business, phones, services, site, team } from '../data/site.js';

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
  const lead = team[0];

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

          <dl className="hero-facts">
            <div><dt>{site.visitFee}</dt><dd>per home visit</dd></div>
            <div><dt>{services.length}</dt><dd>home-care services</dd></div>
            <div><dt>{areas.length}</dt><dd>areas across {site.city}</dd></div>
            {business.since && <div><dt>Since {business.since}</dt><dd>serving {site.city}</dd></div>}
          </dl>

          {lead && (
            <div className="hero-lead-doc">
              {lead.photo
                ? <img className="mini-avatar" src={lead.photo} alt="" width="44" height="44" />
                : <span className="mini-avatar" aria-hidden="true"><Icon name={lead.icon || 'steth'} /></span>}
              <p>
                Care overseen by our <strong>{lead.role}{lead.credential ? `, ${lead.credential}` : ''}</strong>,
                with a team of nurses and physiotherapists.
              </p>
            </div>
          )}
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
