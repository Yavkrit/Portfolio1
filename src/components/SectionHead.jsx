export default function SectionHead({ num, title, sub }) {
  return (
    <header className="sec-head" data-reveal>
      <span className="sec-num mono">({num})</span>
      <h2 className="sec-title">{title}</h2>
      {sub && <p className="sec-sub">{sub}</p>}
    </header>
  );
}
