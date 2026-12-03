import SectionHeader from './SectionHeader';
import type { Project } from '../data/types';

interface Props {
  projects: Project[];
  onOpen: (p: Project) => void;
}

export default function Projects({ projects, onOpen }: Props) {
  return (
    <section id="projects" className="section">
      <SectionHeader en="Selected work" ko="선택한 프로젝트" desc="문제를 정의하고 화면으로 옮긴 경험들입니다." />
      <div className="project-list">
        {projects.map((p, i) => (
          <article key={p.id} className="project-card">
            {p.images && p.images.length > 0 && (
              <div className="project-thumb">
                {p.images.slice(0, 3).map((img) => (
                  <img key={img.src} src={img.src} alt={img.alt} loading="lazy" />
                ))}
              </div>
            )}
            <div className="project-meta">
              <span className="project-no">PROJECT {String(i + 1).padStart(2, '0')}</span>
              <span className="project-type">{p.type}</span>
              {p.status === 'in-progress' && <span className="badge">진행 중</span>}
            </div>
            <h3>{p.name}</h3>
            <p className="project-summary">{p.summary}</p>
            {p.myPart && (
              <p className="my-part">
                <strong>내가 한 일</strong> {p.myPart}
              </p>
            )}
            <ul className="tag-list" aria-label="사용 기술">
              {p.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <p className="project-info">{p.period}</p>
            <p className="project-info">{p.role}</p>
            {p.highlights.length > 0 && (
              <ul className="highlight-list">
                {p.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            )}
            <div className="project-actions">
              {p.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="chip">
                  {l.label}
                </a>
              ))}
              <button type="button" className="chip chip-solid" aria-haspopup="dialog" onClick={() => onOpen(p)}>
                자세히 보기
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
