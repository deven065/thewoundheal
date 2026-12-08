export default function SectionHead({ kicker, title, text, align = 'center', className = 'reveal', style }) {
  return (
    <div className={`section-head ${align === 'left' ? 'left' : ''} ${className}`.trim()} style={style}>
      {kicker && <span className="kicker">{kicker}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
