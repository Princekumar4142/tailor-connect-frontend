export default function RatingStars({ value = 0, count, size = 14 }) {
  const rounded = Math.round(value * 2) / 2;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: size }}>
      <span style={{ color: 'var(--brass)', letterSpacing: 1 }}>
        {'★'.repeat(Math.floor(rounded))}
        {rounded % 1 !== 0 ? '⯨' : ''}
        {'☆'.repeat(5 - Math.ceil(rounded))}
      </span>
      <span style={{ color: 'var(--text-muted)', fontSize: size - 1 }}>
        {value ? value.toFixed(1) : 'New'} {count !== undefined ? `(${count})` : ''}
      </span>
    </span>
  );
}
