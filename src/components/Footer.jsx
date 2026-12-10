import Icon from './Icon.jsx';
import { business, owner, phones, site } from '../data/site.js';

const serviceLinks = [
  { href: '#services', label: 'Doctor Visit at Home' },
  { href: '#services', label: 'Wound Dressing & Bandage Change' },
  { href: '#bed-sore-care', label: 'Bed Sore Treatment' },
  { href: '#services', label: 'Nursing Care at Home' },
  { href: '#services', label: 'Post-Operative Care' },
  { href: '#services', label: 'Physiotherapy at Home' },
];

const companyLinks = [
  { href: '#team', label: 'About Us' },
  { href: '#standards', label: 'Our Care Standards' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#areas', label: 'Service Areas' },
  { href: '#faq', label: 'FAQ' },
  { href: '/privacy-policy', label: 'Privacy Policy' },
];

// `compact` shows only the bottom row (used on the privacy policy page).
export default function Footer({ compact = false }) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer" style={compact ? { paddingTop: 0 } : undefined}>
      <div className="container">
        {!compact && (
          <>
            <div className="footer-grid">
              <div className="footer-brand">
                <img src={site.logo} alt={site.name} width="121" height="64" />
                <p>Doctor visits, wound dressing, nursing and physiotherapy at home across Pune. Care led by {owner.name}.</p>
                {(business.address || business.hours || business.registration) && (
                  <ul className="footer-facts">
                    {business.address && <li><Icon name="pin" />{business.address}</li>}
                    {business.hours && <li><Icon name="clock" />{business.hours}</li>}
                    {business.registration && <li><Icon name="award" />{business.registration}</li>}
                  </ul>
                )}
              </div>
              <div>
                <h4>Services</h4>
                <ul>{serviceLinks.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}</ul>
              </div>
              <div>
                <h4>Company</h4>
                <ul>{companyLinks.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}</ul>
              </div>
              <div>
                <h4>Contact</h4>
                <ul className="footer-contact">
                  <li><Icon name="phone" /><span>{owner.name}<br /><a href={`tel:${phones.main.tel}`}>{phones.main.display}</a></span></li>
                  <li><Icon name="chat" /><a href={`https://wa.me/${phones.main.whatsapp}`} target="_blank" rel="noopener">WhatsApp {owner.name}</a></li>
                </ul>
              </div>
            </div>
            <p className="disclaimer">
              The information on this website is for general awareness and is not a substitute for medical advice. All
              treatments are given as per the advice of the patient's treating doctor. In a medical emergency, call{' '}
              {site.emergencyNumber} or visit the nearest hospital.
            </p>
          </>
        )}
        <div className="footer-bottom" style={compact ? { marginTop: 0 } : undefined}>
          <span suppressHydrationWarning>&copy; {year} {business.legalName || site.name} ({site.domain}). All rights reserved.</span>
          {compact ? <a href="/">Home</a> : <a href="/privacy-policy">Privacy Policy</a>}
        </div>
      </div>
    </footer>
  );
}
