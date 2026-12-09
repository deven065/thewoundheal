import Icon, { WhatsAppLogo } from './Icon.jsx';
import { phones, site } from '../data/site.js';

const greeting = encodeURIComponent(`Hello, I would like to enquire about home care from ${site.name}.`);

// WhatsApp bubble on larger screens, call + WhatsApp bar on phones (CSS decides which shows).
export default function FloatingActions() {
  return (
    <>
      <a
        className="wa-float"
        href={`https://wa.me/${phones.main.whatsapp}?text=${greeting}`}
        target="_blank"
        rel="noopener"
        aria-label="Chat with us on WhatsApp"
      >
        <WhatsAppLogo />
      </a>
      <div className="mobile-bar">
        <a href={`tel:${phones.main.tel}`} className="btn btn-primary"><Icon name="phone" />{phones.main.short}</a>
        <a href={`https://wa.me/${phones.main.whatsapp}?text=${greeting}`} target="_blank" rel="noopener" className="btn btn-green"><Icon name="chat" />WhatsApp</a>
      </div>
    </>
  );
}
