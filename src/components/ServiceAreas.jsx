import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';
import { areas, phones } from '../data/site.js';

export default function ServiceAreas() {
  return (
    <section className="section section-soft" id="areas" style={{ paddingTop: 80, paddingBottom: 80 }}>
      <div className="container">
        <SectionHead kicker="Service areas" title="Home visits across Pune" style={{ marginBottom: 36 }} />
        <ul className="areas reveal">
          {areas.map((a) => <li key={a}><Icon name="pin" />{a}</li>)}
        </ul>
        <p className="areas-note">
          Not sure if we cover your area? Call <a href={`tel:${phones.nursing.tel}`}>{phones.nursing.display}</a> and we'll check for you.
        </p>
      </div>
    </section>
  );
}
