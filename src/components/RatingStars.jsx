export default function RatingStars({ value = 0, count, size = 13.5 }) {
  const rounded = Math.round(value * 2) / 2;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: size }}>
      <span style={{ color: '#0D0F14', letterSpacing: 1 }}>
        {'★'.repeat(Math.floor(rounded))}
        {rounded % 1 !== 0 ? '★' : ''}
        {'☆'.repeat(5 - Math.ceil(rounded))}
      </span>
      <span className="num" style={{ color: 'var(--ink-muted)', fontSize: size - 1, fontWeight: 500 }}>
        {value ? value.toFixed(1) : 'New'} {count !== undefined ? `(${count})` : ''}
      </span>
    </span>
  );
}
