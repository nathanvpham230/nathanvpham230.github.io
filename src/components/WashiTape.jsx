export default function WashiTape({
  color = 'var(--tape-yellow)',
  width = 70,
  rotate = -8,
  style = {},
}) {
  return (
    <div
      className="tape"
      style={{
        background: color,
        width,
        transform: `rotate(${rotate}deg)`,
        ...style,
      }}
      aria-hidden="true"
    />
  );
}
