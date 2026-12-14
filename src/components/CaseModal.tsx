import { useCallback, useEffect, useRef, useState } from 'react';
import type { Project } from '../data/types';

interface Props {
  project: Project | null;
  onClose: () => void;
}

function List({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

export default function CaseModal({ project, onClose }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [closing, setClosing] = useState(false);

  // 닫을 때: 내용과 창이 먼저 내려가고, 배경이 마지막에 걷힌 뒤 실제로 닫음
  const requestClose = useCallback(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      onClose();
      return;
    }
    setClosing(true);
  }, [onClose]);

  useEffect(() => {
    setClosing(false);
  }, [project]);

  useEffect(() => {
    if (!closing) return;
    const t = window.setTimeout(onClose, 420);
    return () => window.clearTimeout(t);
  }, [closing, onClose]);

  useEffect(() => {
    if (!project) return;
    const lastFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    const dialog = dialogRef.current;
    dialog?.querySelector<HTMLElement>('.modal-close')?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') requestClose();
      if (e.key !== 'Tab' || !dialog) return;
      const focusables = dialog.querySelectorAll<HTMLElement>('a[href], button');
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      lastFocus?.focus();
    };
  }, [project, requestClose]);

  if (!project) return null;
  const c = project.caseStudy;

  return (
    <div className={closing ? 'modal-backdrop closing' : 'modal-backdrop'} onClick={requestClose}>
      <div
        ref={dialogRef}
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal-close" aria-label="닫기" onClick={requestClose}>
          <span aria-hidden="true">✕</span>
        </button>
        <h2 id="case-title">
          {project.name}
          {project.status === 'in-progress' && <span className="wip">개발 중</span>}
        </h2>
        <p className="modal-sum">{project.summary}</p>
        <p className="modal-when">{project.period.replace(/^개발기간:\s*/, '')}</p>

        {project.links.length > 0 && (
          <div className="project-actions modal-links">
            {project.links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className={i === 0 ? 'btn btn-primary' : 'btn btn-ghost'}
              >
                {l.label}
              </a>
            ))}
          </div>
        )}

        {project.images && project.images.length > 0 && (
          <div className="modal-gallery">
            {project.images.map((img) => (
              <img key={img.src} src={img.src} alt={img.alt} loading="lazy" />
            ))}
          </div>
        )}

        <section>
          <h3>만든 이유</h3>
          <p>{c.brief}</p>
        </section>
        <section>
          <h3>맡은 역할</h3>
          <p>{c.role}</p>
        </section>
        <section>
          <h3>어떻게 풀었나</h3>
          <List items={c.approach} />
        </section>
        <section>
          <h3>결과</h3>
          <List items={c.outcome} />
        </section>
      </div>
    </div>
  );
}
