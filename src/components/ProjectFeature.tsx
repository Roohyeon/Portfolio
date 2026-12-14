import { useState } from 'react';
import type { Project } from '../data/types';

interface Props {
  project: Project;
  index: number;
}

/** 처음부터 보여 줄 "어떻게 풀었나" 개수. 나머지는 같은 자리에서 펼침 */
const SHOWN = 4;

/** 대표 프로젝트 한 개: 메인 이미지 + 보조 이미지, 옆에 내용을 모달 없이 펼쳐 보여 줌 */
export default function ProjectFeature({ project: p, index }: Props) {
  const images = p.images ?? [];
  const [active, setActive] = useState(0);
  const main = images[active];
  const c = p.caseStudy;
  const shown = c.approach.slice(0, SHOWN);
  const rest = c.approach.slice(SHOWN);
  const titleId = `feature-${p.id}`;

  return (
    <article className={index % 2 === 1 ? 'feature feature-rev' : 'feature'} aria-labelledby={titleId}>
      <div className="feature-media">
        {main ? (
          <div className="feature-main">
            <img key={main.src} src={main.src} alt={main.alt} loading="lazy" />
          </div>
        ) : (
          <div className="feature-main feature-empty" aria-hidden="true">
            {p.name}
          </div>
        )}
        {images.length > 1 && (
          <ul className="feature-thumbs" aria-label={`${p.name} 화면 고르기`}>
            {images.map((img, i) => (
              <li key={img.src}>
                <button
                  type="button"
                  aria-pressed={i === active}
                  aria-label={`${i + 1}번째 화면 크게 보기: ${img.alt}`}
                  onClick={() => setActive(i)}
                >
                  <img src={img.src} alt="" loading="lazy" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="feature-body">
        <p className="feature-num" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </p>
        <h3 id={titleId} className="feature-name">
          {p.name}
          {p.status === 'in-progress' && <span className="wip">개발 중</span>}
        </h3>
        <p className="feature-sum">{p.summary}</p>
        <p className="feature-meta">
          <span>{p.role}</span>
          <span>{p.period.replace(/^개발기간:\s*/, '')}</span>
        </p>

        <div className="feature-block">
          <h4>만든 이유</h4>
          <p>{c.brief}</p>
        </div>
        <div className="feature-block">
          <h4>어떻게 풀었나</h4>
          <ul className="feature-list">
            {shown.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          {rest.length > 0 && (
            <details className="feature-more">
              <summary>{rest.length}개 더 보기</summary>
              <ul className="feature-list">
                {rest.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </details>
          )}
        </div>
        {c.outcome.length > 0 && (
          <div className="feature-block">
            <h4>결과</h4>
            <ul className="feature-list">
              {c.outcome.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        )}

        <ul className="tag-list feature-stack" aria-label="사용 기술">
          {p.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        {p.links.length > 0 && (
          <div className="project-actions feature-links">
            {p.links.map((l, i) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className={i === 0 ? 'btn btn-primary' : 'btn btn-ghost'}>
                {l.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
