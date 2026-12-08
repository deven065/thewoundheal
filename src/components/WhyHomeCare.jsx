import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';
import { homeVsHospital } from '../data/site.js';

export default function WhyHomeCare() {
  return (
    <section className="section section-soft" id="why-home-care">
      <div className="container">
        <SectionHead
          kicker="Why care at home"
          title="Easier on the patient, easier on the family"
          text="For wounds, bed sores and recovery that need regular attention, care at home removes the hardest part: getting the patient to the clinic."
        />
        <div className="compare reveal" role="table" aria-label="Care at home compared with clinic visits">
          <div className="compare-row compare-header" role="row">
            <span role="columnheader" />
            <span role="columnheader" className="compare-us"><Icon name="home" />Care at home</span>
            <span role="columnheader">Clinic / hospital visits</span>
          </div>
          {homeVsHospital.map((r) => (
            <div className="compare-row" role="row" key={r.point}>
              <span role="rowheader" className="compare-point">{r.point}</span>
              <span role="cell" className="compare-us"><Icon name="check" />{r.home}</span>
              <span role="cell" className="compare-away">{r.away}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
