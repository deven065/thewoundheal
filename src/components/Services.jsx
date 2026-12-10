import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';
import { phones, services } from '../data/site.js';

function ServiceCard({ service }) {
  const { icon, color, title, text, items, cta, featured, badge } = service;
  const link = cta.phone
    ? { href: `tel:${phones[cta.phone].tel}`, label: `Call ${phones[cta.phone].display}` }
    : cta;

  if (featured) {
    return (
      <article className="service-card featured reveal">
        <div className="featured-intro">
          <div className={`service-icon ${color}`}><Icon name={icon} /></div>
          {badge && <span className="featured-badge">{badge}</span>}
          <h3>{title}</h3>
          <p>{text}</p>
          <a className="card-link" href={link.href}>{link.label} <Icon name="arrow" /></a>
        </div>
        <ul className="checklist">
          {items.map((item) => (
            <li key={item}><Icon name="check" />{item}</li>
          ))}
        </ul>
      </article>
    );
  }

  return (
    <article className="service-card reveal">
      <div className={`service-icon ${color}`}><Icon name={icon} /></div>
      <h3>{title}</h3>
      <p>{text}</p>
      <ul className="checklist">
        {items.map((item) => (
          <li key={item}><Icon name="check" />{item}</li>
        ))}
      </ul>
      <a className="card-link" href={link.href}>{link.label} <Icon name="arrow" /></a>
    </article>
  );
}

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <SectionHead
          kicker="Our services"
          title="Home healthcare services in Pune"
          text="From a single dressing change to ongoing care for a bedridden family member, we plan treatment around the patient's condition and your doctor's instructions."
        />
        <div className="services-grid">
          {services.map((s) => <ServiceCard key={s.title} service={s} />)}
        </div>
      </div>
    </section>
  );
}
