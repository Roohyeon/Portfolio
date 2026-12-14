import SectionHeader from './SectionHeader';
import type { Project } from '../data/types';

interface Props {
  projects: Project[];
  onOpen: (p: Project) => void;
}

/** 인쇄(PDF)할 때만 보이는 상세 내용. 화면에서는 모달로 봅니다. 작성 중 메모(TODO)는 빼고 출력 */
function PrintCase({ p }: { p: Project }) {
  const c = p.caseStudy;
  const clean = (items: string[]) => items.filter((t) => !t.includes('TODO'));
  const rows: [string, string[]][] = [
    ['Approach', clean(c.approach)],
    ['Outcome', clean(c.outcome)],
    ['Next', clean(c.next)],
  ];
  return (
    <div className="print-case">
      <p>
        <strong>Brief</strong> {c.brief}
      </p>
      {c.constraints.length > 0 && (
        <p>
          <strong>Constraints</strong> {clean(c.constraints).join(', ')}
        </p>
      )}
      {rows
        .filter(([, items]) => items.length > 0)
        .map(([label, items]) => (
          <div key={label}>
            <strong>{label}</strong>
            <ul>
              {items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        ))}
      {p.links.length > 0 && <p className="print-links">{p.links.map((l) => l.href).join('   ')}</p>}
    </div>
  );
}

export default function Projects({ projects, onOpen }: Props) {
  return (
    <section id="projects" className="section">
      <SectionHeader en="Projects" ko="프로젝트" desc="문제를 정의하고 화면으로 옮긴 경험들입니다." />
      <div className="project-list">
        {projects.map((p) => (
          <article key={p.id} className="project-card">
            {p.images && p.images.length > 0 && (
              <div className="project-thumb">
                {p.images.slice(0, 3).map((img) => (
                  <img key={img.src} src={img.src} alt={img.alt} loading="lazy" />
                ))}
              </div>
            )}
            <div className="project-meta">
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
            <PrintCase p={p} />
          </article>
        ))}
      </div>
    </section>
  );
}
