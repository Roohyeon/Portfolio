import { useEffect, useRef } from 'react';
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

  useEffect(() => {
    if (!project) return;
    const lastFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    const dialog = dialogRef.current;
    dialog?.querySelector<HTMLElement>('.modal-close')?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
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
  }, [project, onClose]);

  if (!project) return null;
  const c = project.caseStudy;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        ref={dialogRef}
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal-close" aria-label="닫기" onClick={onClose}>
          ✕
        </button>
        <h2 id="case-title">
          {project.name}
          {project.status === 'in-progress' && <span className="badge">진행 중</span>}
        </h2>
        <p className="muted">
          {project.type}, {project.period}
        </p>

        {project.images && project.images.length > 0 && (
          <div className="modal-gallery">
            {project.images.map((img) => (
              <img key={img.src} src={img.src} alt={img.alt} loading="lazy" />
            ))}
          </div>
        )}

        <section>
          <h3>Brief</h3>
          <p>{c.brief}</p>
        </section>
        <section>
          <h3>Role</h3>
          <p>{c.role}</p>
        </section>
        <section>
          <h3>Constraints</h3>
          <ul className="tag-list">
            {c.constraints.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>
        <section>
          <h3>Approach</h3>
          <List items={c.approach} />
        </section>
        <section>
          <h3>Outcome</h3>
          <List items={c.outcome} />
        </section>
        {c.next.length > 0 && (
          <section>
            <h3>Next</h3>
            <List items={c.next} />
          </section>
        )}

        {project.links.length > 0 && (
          <div className="project-actions">
            {project.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="chip">
                {l.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
