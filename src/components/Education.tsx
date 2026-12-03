import SectionHeader from './SectionHeader';
import { education } from '../data/profile';

export default function Education() {
  return (
    <section id="education" className="section">
      <SectionHeader en="Education" ko="학력 · 교육 · 자격증" />
      <ul className="timeline">
        {education.map((e) => (
          <li key={e.title}>
            <span className="period">{e.period}</span>
            <div>
              <strong>{e.title}</strong>
              {e.detail && <span className="muted">{e.detail}</span>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
