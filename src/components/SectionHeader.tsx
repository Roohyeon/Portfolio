import { useOpticalAlign } from '../hooks/useOpticalAlign';

interface Props {
  en: string;
  ko: string;
  desc?: string;
}

/** 히어로와 같은 방식: 옅은 영어 단어 위에 한국어 제목을 살짝 겹쳐 올림 */
export default function SectionHeader({ en, ko, desc }: Props) {
  const enRef = useOpticalAlign<HTMLParagraphElement>();
  return (
    <div className="section-header">
      <p ref={enRef} className="en" aria-hidden="true">
        {en}
      </p>
      <h2 className="ko">{ko}</h2>
      {desc && <p className="desc">{desc}</p>}
    </div>
  );
}
