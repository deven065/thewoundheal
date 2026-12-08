import Icon, { WhatsAppLogo } from './Icon.jsx';
import { phones, site } from '../data/site.js';

const greeting = encodeURIComponent(`Hello, I would like to enquire about home care from ${site.name}.`);

// WhatsApp bubble on larger screens, two-button call bar on phones (CSS decides which shows).
export default function FloatingActions() {
  return (
    <>
      <a
        className="wa-float"
        href={`https://wa.me/${phones.nursing.whatsapp}?text=${greeting}`}
        target="_blank"
        rel="noopener"
        aria-label="Chat with us on WhatsApp"
      >
        <WhatsAppLogo />
      </a>
      <div className="mobile-bar">
        <a href={`tel:${phones.nursing.tel}`} className="btn btn-primary"><Icon name="phone" />{phones.nursing.short}</a>
        <a href={`tel:${phones.physio.tel}`} className="btn btn-green"><Icon name="phone" />{phones.physio.short}</a>
      </div>
    </>
  );
}
