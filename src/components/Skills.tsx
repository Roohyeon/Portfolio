import SectionHeader from './SectionHeader';
import { skills } from '../data/profile';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHeader en="Skills" ko="기술" />
      <div className="skill-grid">
        {skills.map((g) => (
          <div key={g.label} className="skill-group">
            <h3>{g.label}</h3>
            <ul className="tag-list">
              {g.items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
