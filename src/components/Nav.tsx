import { useEffect, useState } from 'react';

const MENU = [
  { id: 'profile', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function Nav() {
  const [active, setActive] = useState('');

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
      <ul className="nav-inner">
        {MENU.map((m) => (
          <li key={m.id}>
            <a
              href={`#${m.id}`}
              className={active === m.id ? 'active' : ''}
              aria-current={active === m.id ? 'true' : undefined}
            >
              {m.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
