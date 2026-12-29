export default function SectionHeading({ eyebrow, title, intro, align = 'left', id }) {
  const alignment = align === 'center' ? 'mx-auto text-center' : '';
  return (
    <header className={`max-w-3xl ${alignment}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className="mt-3 text-3xl font-black leading-tight tracking-tight text-charcoal sm:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-4 text-lg leading-relaxed text-charcoal/70">{intro}</p>}
    </header>
  );
}
