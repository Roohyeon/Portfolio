interface Props {
  en: string;
  ko: string;
  desc?: string;
}

export default function SectionHeader({ en, ko, desc }: Props) {
  return (
    <header className="section-header">
      <h2>
        <span className="en">{en}</span>
        <span className="ko">{ko}</span>
      </h2>
      {desc && <p>{desc}</p>}
    </header>
  );
}
