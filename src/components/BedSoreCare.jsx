import Icon from './Icon.jsx';
import { bedSoreStages, phones } from '../data/site.js';

export default function BedSoreCare() {
  return (
    <section className="section" id="bed-sore-care">
      <div className="container bedsore-layout">
        <div className="bedsore-intro reveal">
          <span className="kicker">Bed sore care</span>
          <div className="section-head left" style={{ marginBottom: '1.4rem' }}>
            <h2>Bed sore management at every stage</h2>
          </div>
          <p>
            Bed sores (pressure ulcers) develop when a patient stays in one position for a long time. Caught early,
            most can be healed. Left untreated, they can become deep and infected.
          </p>
          <p>Our nurses assess the sore, treat it with the right dressings and show your family how to prevent new ones.</p>
          <div className="callout">
            <Icon name="alert" />
            <p>
              <strong>Don't wait.</strong> If you notice redness that doesn't fade, broken skin, discharge or a bad
              smell on a bedridden patient, call us on <a href={`tel:${phones.nursing.tel}`}>{phones.nursing.display}</a>.
            </p>
          </div>
          <div style={{ marginTop: '1.6rem' }}>
            <a href={`tel:${phones.nursing.tel}`} className="btn btn-primary"><Icon name="phone" />Call a Bed Sore Nurse</a>
          </div>
        </div>

        <div className="stages">
          {bedSoreStages.map((s) => (
            <div className="stage reveal" key={s.stage}>
              <div className="stage-tag"><b>{s.stage}</b><span>Stage</span></div>
              <div className="stage-body">
                <h3>{s.title}</h3>
                <ul>{s.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
