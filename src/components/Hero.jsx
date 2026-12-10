import Icon from './Icon.jsx';
import { areas, business, owner, phones, services, site, team } from '../data/site.js';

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
            Expert <span className="hl">wound care</span> and nursing <span className="hl-green">at home</span> in Pune.
          </h1>
          <p className="hero-lead">
            Dr. Kharpude visits patients at home himself, and our trained nurses and physiotherapists come to you for
            wound dressing and bandage changes, bed sore care, post-surgery recovery and rehabilitation. Your family gets
            proper care without repeated hospital trips.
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
                : <span className="mini-avatar" aria-hidden="true">{lead.initials}</span>}
              <p>
                Care led by <strong>{lead.name}</strong>, who handles every booking and visits patients himself, with a team of trained nurses and physiotherapists.
              </p>
            </div>
          )}
        </div>

        <aside className="hero-card" aria-label={`Contact ${site.name}`}>
          <div className="hero-card-head">
            <h2>Speak to {owner.name}</h2>
            <p>Book a doctor's visit at home, or tell him about the patient and he'll send the right nurse or therapist.</p>
          </div>
          <div className="hero-card-body">
            <LineCard line={phones.main} icon="phone" color="blue" />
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
