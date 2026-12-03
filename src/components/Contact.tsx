import { useState, type FormEvent } from 'react';
import SectionHeader from './SectionHeader';
import { profile } from '../data/profile';

export default function Contact() {
  const { email, github, blog } = profile.contact;
  const [form, setForm] = useState({ name: '', from: '', message: '' });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[포트폴리오] ${form.name}님의 메시지`);
    const body = encodeURIComponent(`${form.message}\n\n보낸 사람: ${form.name} (${form.from})`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  const links = [
    github && { label: 'GitHub', href: github },
    blog && { label: 'Blog', href: blog },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <section id="contact" className="section">
      <SectionHeader en="Contact" ko="연락처" />
      <div className="contact-grid">
        <div className="contact-info">
          <h3>연락 정보</h3>
          <dl>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${email}`}>{email}</a>
              </dd>
            </div>
            {links.map((l) => (
              <div key={l.label}>
                <dt>{l.label}</dt>
                <dd>
                  <a href={l.href} target="_blank" rel="noreferrer">
                    {l.href.replace(/^https?:\/\//, '')}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <form className="contact-form" onSubmit={onSubmit}>
          <h3>메시지 보내기</h3>
          <label>
            이름
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </label>
          <label>
            이메일
            <input
              required
              type="email"
              value={form.from}
              onChange={(e) => setForm({ ...form, from: e.target.value })}
            />
          </label>
          <label>
            메시지
            <textarea
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
          </label>
          <button type="submit" className="btn btn-primary">
            메일 앱에서 보내기
          </button>
        </form>
      </div>
    </section>
  );
}
