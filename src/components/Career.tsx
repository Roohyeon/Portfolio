import SectionHeader from './SectionHeader';
import { careers } from '../data/profile';

export default function Career() {
  return (
    <section id="career" className="section">
      <SectionHeader en="Experience" ko="경력" desc="웹퍼블리셔, MD 실무 총 1년 6개월" />
      <div className="career-list">
        {careers.map((c) => (
          <article key={c.company} className="career-card">
            <header>
              <h3>{c.company}</h3>
              <p className="muted">
                {c.period}, {c.duration}
              </p>
            </header>
            <p>
              <strong>역할</strong> {c.role}
            </p>
            {c.summary && <p className="muted">{c.summary}</p>}
            <p className="label">핵심 기여</p>
            <ul className="highlight-list">
              {c.contributions.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            {c.result && (
              <p className="result">
                <strong>성과</strong> {c.result}
              </p>
            )}
            <ul className="tag-list">
              {c.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
