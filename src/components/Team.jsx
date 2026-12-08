import SectionHead from './SectionHead.jsx';
import { modalities, team } from '../data/site.js';

export default function Team() {
  return (
    <section className="section section-soft" id="team">
      <div className="container">
        <SectionHead
          kicker="Our team"
          title="The people behind your care"
          text="Medicine, diagnosis, nursing and rehabilitation work together, so every patient gets a plan that is reviewed as a team."
        />
        <div className="team-grid">
          {team.map((m) => (
            <article className="member reveal" key={m.name}>
              {m.photo ? (
                <img className="avatar avatar-photo" src={m.photo} alt={m.name} width="96" height="96" loading="lazy" />
              ) : (
                <div className="avatar" aria-hidden="true">{m.initials}</div>
              )}
              <h3>{m.name}</h3>
              <div className="role">{m.role}</div>
              <p>{m.bio}</p>
            </article>
          ))}
        </div>

        <div className="equipment reveal">
          <h3>Physiotherapy modalities we use</h3>
          <ul>{modalities.map((m) => <li key={m}>{m}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
