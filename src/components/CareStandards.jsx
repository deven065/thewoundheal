import Icon from './Icon.jsx';
import { careStandards } from '../data/site.js';

export default function CareStandards() {
  return (
    <section className="section" id="standards">
      <div className="container">
        <div className="standards reveal">
          <div className="standards-head">
            <span className="kicker">Our care standards</span>
            <h2>What you can expect at every visit</h2>
            <p>
              Letting someone into your home to care for a loved one takes trust. These are the standards our nurses and
              therapists follow on every visit.
            </p>
          </div>
          <ul className="standards-grid">
            {careStandards.map((s) => (
              <li key={s.title}>
                <span className="standards-icon"><Icon name={s.icon} /></span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
