import SectionHeader from './SectionHeader';
import { profile } from '../data/profile';

export default function About() {
  return (
    <section id="profile" className="section">
      <SectionHeader en="About" ko="소개" />
      <div className="about-lead">
        {profile.aboutLead.map((t) => (
          <p key={t}>{t}</p>
        ))}
      </div>
      <div className="about-points">
        {profile.aboutPoints.map((pt) => (
          <article key={pt.title} className="about-point">
            <h3>{pt.title}</h3>
            <p className="sum">{pt.summary}</p>
            <ul>
              {pt.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
