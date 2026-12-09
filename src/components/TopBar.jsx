import Icon from './Icon.jsx';
import { phones } from '../data/site.js';

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="container">
        <div className="topbar-items">
          <span><Icon name="pin" />Home visits across Pune &amp; Pimpri-Chinchwad</span>
        </div>
        <div className="topbar-items">
          <span><Icon name="phone" />{phones.main.label} <a href={`tel:${phones.main.tel}`}>{phones.main.display}</a></span>
        </div>
      </div>
    </div>
  );
}
