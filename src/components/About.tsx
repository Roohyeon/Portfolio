import SectionHeader from './SectionHeader';
import { profile } from '../data/profile';

export default function About() {
  return (
    <section id="profile" className="section">
      <SectionHeader en="About" ko="소개" />
      <div className="about-top">
        <p className="label">한줄평</p>
        <p className="one-liner">{profile.oneLiner}</p>
        <ul className="tag-list">
          {profile.keywords.map((k) => (
            <li key={k}>{k}</li>
          ))}
        </ul>
      </div>

      <dl className="stats">
        {profile.stats.map((s) => (
          <div key={s.label} className="stat">
            <dd>{s.value}</dd>
            <dt>{s.label}</dt>
          </div>
        ))}
      </dl>

      <div className="about-body">
        <div>
          <p className="label">자기소개</p>
          {profile.about.map((p) => (
            <p key={p.slice(0, 16)}>{p}</p>
          ))}
        </div>
        <div className="ai-box">
          <p className="label">AI와 일하는 법</p>
          <p>{profile.aiWay}</p>
        </div>
      </div>

      <p className="label">일하는 방식</p>
      <div className="work-grid">
        {profile.workStyle.map((w) => (
          <article key={w.title} className="work-card">
            <h3>{w.title}</h3>
            <p>{w.desc}</p>
            <p className="proof">{w.proof}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
