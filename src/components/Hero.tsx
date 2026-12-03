import { useState } from 'react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';

export default function Hero() {
  const [photoOk, setPhotoOk] = useState(true);
  const last = profile.headline.length - 1;

  return (
    <header id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="eyebrow">{profile.nameEn.toUpperCase()} · PORTFOLIO</p>
          <h1>
            {profile.headline.map((line, i) => (
              <span key={line} className={i === last ? 'accent' : undefined}>
                {line}
              </span>
            ))}
          </h1>
          <p className="hero-intro">
            {profile.intro[0]}
            <br />
            {profile.intro[1]}
          </p>
          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              프로젝트 보기
            </a>
            <a href="#contact" className="btn btn-ghost">
              연락하기
            </a>
          </div>
        </div>

        <aside className="profile-card" aria-label="프로필">
          <p className="eyebrow">FRONTEND DEVELOPER</p>
          <div className="profile-body">
            {photoOk ? (
              <img src={profile.photo} alt={`${profile.name} 프로필 사진`} onError={() => setPhotoOk(false)} />
            ) : (
              <div className="photo-fallback" aria-hidden="true">
                {profile.logo.replace('.', '')}
              </div>
            )}
            <div className="profile-text">
              <strong>{profile.name}</strong>
              <span className="muted">{profile.nameEn}</span>
              <span className="stack">{profile.mainStack}</span>
            </div>
          </div>
        </aside>
      </div>

      <div className="hero-strip">
        <div className="container strip-inner">
          <span>FRONTEND DEVELOPMENT</span>
          <span>{projects.map((p) => p.name).join(' · ')}</span>
        </div>
      </div>
    </header>
  );
}
