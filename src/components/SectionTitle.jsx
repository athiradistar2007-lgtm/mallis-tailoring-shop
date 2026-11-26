import Reveal from './Reveal.jsx';

export default function SectionTitle({ eyebrow, title, subtitle, light = false, align = 'center' }) {
  return (
    <Reveal className={`section-title text-${align} ${light ? 'is-light' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      <span className="gold-rule" aria-hidden="true" />
      {subtitle && <p>{subtitle}</p>}
    </Reveal>
  );
}
