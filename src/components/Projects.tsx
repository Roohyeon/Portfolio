import SectionHeader from './SectionHeader';
import ProjectFeature from './ProjectFeature';
import type { Project } from '../data/types';

interface Props {
  featured: Project[];
  more: Project[];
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

/** "개발기간: " 같은 앞말을 떼고 값만 */
const when = (p: Project) => p.period.replace(/^개발기간:\s*/, '');

export default function Projects({ featured, more, onOpen }: Props) {
  return (
    <section id="projects" className="section">
      <SectionHeader en="Projects" ko="프로젝트" />
      <div className="features">
        {featured.map((p, i) => (
          <ProjectFeature key={p.id} project={p} index={i} />
        ))}
      </div>

      {more.length > 0 && (
        <div className="more-projects">
          <h3 className="more-title">다른 프로젝트</h3>
          <p className="more-desc">이미지를 누르면 프로젝트 내용을 볼 수 있습니다.</p>
          <ul className="project-tiles">
            {more.map((p) => (
              <li key={p.id} className="project-tile">
                <button type="button" aria-haspopup="dialog" onClick={() => onOpen(p)}>
                  {p.images && p.images.length > 0 ? (
                    <span className="tile-shots" aria-hidden="true">
                      {p.images.slice(0, 3).map((img) => (
                        <img key={img.src} src={img.src} alt="" loading="lazy" />
                      ))}
                    </span>
                  ) : (
                    <span className="tile-shots tile-empty" aria-hidden="true">
                      {p.name}
                    </span>
                  )}
                  <span className="tile-cover">
                    <span className="tile-name">
                      {p.name}
                      {p.status === 'in-progress' && <span className="wip">개발 중</span>}
                    </span>
                    <span className="tile-sum">{p.summary}</span>
                    <span className="tile-when">{when(p)}</span>
                  </span>
                </button>
                <PrintCase p={p} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
