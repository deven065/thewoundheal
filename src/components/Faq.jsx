import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';
import { faqs } from '../data/site.js';

export default function Faq() {
  return (
    <section className="section" id="faq">
      <div className="container">
        <SectionHead kicker="FAQ" title="Questions families often ask" />
        <div className="faq reveal">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q} <Icon name="plus" /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
