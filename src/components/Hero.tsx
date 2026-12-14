import { profile } from '../data/profile';
import { useOpticalAlign } from '../hooks/useOpticalAlign';

export default function Hero() {
  const bigRef = useOpticalAlign<HTMLHeadingElement>();
  return (
    <header id="top" className="hero">
      <div className="container hero-inner">
        <h1 ref={bigRef} className="hero-big hero-fade">Front-End</h1>
        <p className="hero-name hero-fade">
          프론트엔드 개발자 <b>{profile.name}</b>입니다.
        </p>
        <p className="hero-desc">
          <span className="hero-fade">기획 의도를 화면으로 완성해</span>
          <span className="hero-fade">{profile.intro[1]}</span>
        </p>
      </div>
    </header>
  );
}
