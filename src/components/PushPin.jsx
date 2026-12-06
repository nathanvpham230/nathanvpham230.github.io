export default function PushPin({ color = 'var(--pin-red)', style = {} }) {
  return (
    <div
      className="pin"
      style={{ background: color, ...style }}
      aria-hidden="true"
    />
  );
}
