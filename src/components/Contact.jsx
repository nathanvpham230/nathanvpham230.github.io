import PushPin from './PushPin';

const links = [
  { label: 'Email', href: 'mailto:nathantrieupham@yahoo.com', value: 'nathantrieupham@yahoo.com' },
  { label: 'GitHub', href: 'https://github.com/nathanvpham230', value: 'github.com/nathanvpham230' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/nathanvpham230', value: 'linkedin.com/in/nathanvpham230' },
];

export default function Contact() {
  return (
    <div
      id="contact"
      className="relative w-64 -rotate-2 p-6"
      style={{ background: 'var(--tape-yellow)', boxShadow: '0 10px 20px rgba(0,0,0,0.3)' }}
    >
      <PushPin color="var(--pin-red)" style={{ top: -11, left: '50%', marginLeft: -11, zIndex: 20 }} />
      <h2 className="font-hand text-3xl mb-3 text-[var(--ink)]">Let's talk</h2>
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l.label}>
            <span className="font-mono text-[10px] uppercase block text-[var(--ink)]/70">
              {l.label}
            </span>
            <a
              href={l.href}
              className="text-sm text-[var(--ink)] underline decoration-dashed underline-offset-2 hover:opacity-70"
            >
              {l.value}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
