import SectionHead from './SectionHead.jsx';
import { steps } from '../data/site.js';

export default function HowItWorks() {
  return (
    <section className="section section-soft" id="how-it-works">
      <div className="container">
        <SectionHead
          kicker="How it works"
          title="Getting care at home is simple"
          text="No waiting rooms or travel for the patient. Here is what happens after you contact us."
        />
        <ol className="steps">
          {steps.map((step, i) => (
            <li className="step reveal" key={step.title}>
              <div className="step-num">{i + 1}</div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
