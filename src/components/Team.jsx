import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';
import { modalities, team } from '../data/site.js';

function Avatar({ member }) {
  if (member.photo) {
    return <img className="avatar avatar-photo" src={member.photo} alt={member.name || member.role} width="96" height="96" loading="lazy" />;
  }
  if (member.initials) return <div className="avatar" aria-hidden="true">{member.initials}</div>;
  return <div className="avatar avatar-icon" aria-hidden="true"><Icon name={member.icon || 'users'} /></div>;
}

export default function Team() {
  const single = team.length === 1;

  return (
    <section className="section section-soft" id="team">
      <div className="container">
        <SectionHead
          kicker="Our team"
          title={single ? 'Who coordinates your care' : 'The people behind your care'}
          text={
            single
              ? 'Behind every home visit is a team of nurses and physiotherapists, coordinated so that each patient gets consistent, well-supervised care.'
              : 'Medicine, diagnosis, nursing and rehabilitation work together, so every patient gets a plan that is reviewed as a team.'
          }
        />
        <div className={`team-grid${single ? ' single' : ''}`}>
          {team.map((m) => {
            // Named members: name as title, role underneath. Unnamed: role as title, credential underneath.
            const title = m.name || m.role;
            const subtitle = m.name ? [m.role, m.credential].filter(Boolean).join(' · ') : m.credential;
            return (
              <article className="member reveal" key={m.role}>
                <Avatar member={m} />
                <div className="member-text">
                  <h3>{title}</h3>
                  {subtitle && <div className="role">{subtitle}</div>}
                  <p>{m.bio}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="equipment reveal">
          <h3>Physiotherapy modalities we use</h3>
          <ul>{modalities.map((m) => <li key={m}>{m}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
