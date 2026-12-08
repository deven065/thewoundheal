import Icon from './Icon.jsx';
import { promises } from '../data/site.js';

export default function OurPromise() {
  return (
    <section className="section">
      <div className="container">
        <div className="promise reveal">
          <div>
            <span className="kicker" style={{ color: '#7fd49c' }}>Our promise</span>
            <h2>Modern treatment with a human touch</h2>
            <p>
              Caring for a family member at home is stressful. We aim to be dependable support, not just a service,
              for the patient and the people looking after them.
            </p>
          </div>
          <ul className="promise-list">
            {promises.map((p) => (
              <li key={p.title}>
                <Icon name="check" />
                <div><strong>{p.title}</strong><span>{p.text}</span></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
