import Icon from './Icon.jsx';
import { phones, emails } from '../data/site.js';

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="container">
        <div className="topbar-items">
          <span><Icon name="pin" />Home visits across Pune &amp; Pimpri-Chinchwad</span>
          <span className="hide-sm">
            <Icon name="mail" />
            <a href={`mailto:${emails.care.address}`}>{emails.care.address}</a>
          </span>
        </div>
        <div className="topbar-items">
          <span>Nursing &amp; wound care <a href={`tel:${phones.nursing.tel}`}>{phones.nursing.display}</a></span>
          <span className="hide-sm">Physiotherapy <a href={`tel:${phones.physio.tel}`}>{phones.physio.display}</a></span>
        </div>
      </div>
    </div>
  );
}
