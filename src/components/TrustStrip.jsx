import Icon from './Icon.jsx';
import { trustPoints } from '../data/site.js';

export default function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Why families choose us">
      <div className="container trust-grid">
        {trustPoints.map((p) => (
          <div className="trust-item" key={p.title}>
            <Icon name={p.icon} />
            <div><h3>{p.title}</h3><p>{p.text}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}
