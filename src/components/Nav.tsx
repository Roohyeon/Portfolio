import { useEffect, useState } from 'react';
import { profile } from '../data/profile';

const MENU = [
  { id: 'projects', label: '프로젝트' },
  { id: 'profile', label: '소개' },
  { id: 'skills', label: '기술' },
  { id: 'career', label: '경력' },
  { id: 'contact', label: '연락처' },
];

export default function Nav() {
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sections = MENU.map((m) => document.getElementById(m.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <nav className="nav" aria-label="주요 메뉴">
      <div className="nav-inner">
        <a href="#top" className="logo">
          {profile.logo}
        </a>
        <ul id="nav-menu" className={open ? 'open' : ''}>
          {MENU.map((m) => (
            <li key={m.id}>
              <a
                href={`#${m.id}`}
                className={active === m.id ? 'active' : ''}
                aria-current={active === m.id ? 'true' : undefined}
                onClick={() => setOpen(false)}
              >
                {m.label}
              </a>
            </li>
          ))}
        </ul>
        <span className="nav-role">{profile.role}</span>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-menu"
          aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>
    </nav>
  );
}
