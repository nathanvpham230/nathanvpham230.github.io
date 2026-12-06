const links = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#resume', label: 'Resume' },
  { href: '#contact', label: 'Contact' },
];

export default function Sidebar() {
  return (
    <aside
      className="lg:sticky lg:top-0 lg:self-start lg:h-screen lg:w-[22rem] w-full z-40 shrink-0"
      style={{ background: 'var(--sidebar-bg)' }}
    >
      {/* Mobile / portrait: compact top bar */}
      <div className="flex lg:hidden items-center justify-between px-5 py-3 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden bg-[var(--card-cream-2)] flex items-center justify-center shrink-0">
            <span className="font-mono text-[8px] text-[var(--ink-soft)]">photo</span>
          </div>
          <h1 className="font-hand text-lg text-[var(--card-cream)] leading-none">Your Name</h1>
        </div>
        <nav className="flex gap-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-[10px] uppercase tracking-wide text-[var(--card-cream)]/80 hover:text-[var(--tape-yellow)] transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>

      {/* Landscape / desktop: large photo, name below, nav pushed further down */}
      <div className="hidden lg:flex lg:flex-col px-8 py-14 h-full">
        <div className="w-full aspect-square paper-edge p-2.5 -rotate-2">
          <div className="w-full h-full bg-[var(--card-cream-2)] border border-dashed border-black/20 flex items-center justify-center">
            <span className="font-mono text-sm text-[var(--ink-soft)]">photo</span>
          </div>
        </div>

        <h1 className="font-hand text-4xl text-[var(--card-cream)] leading-tight mt-6">
          Your Name
        </h1>
        <p className="font-mono text-sm uppercase tracking-wide text-[var(--card-cream)]/60 mt-1.5">
          Hardware &amp; Firmware Engineer
        </p>

        <nav className="flex flex-col gap-3.5 mt-16">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-base uppercase tracking-wide text-[var(--card-cream)]/80 hover:text-[var(--tape-yellow)] transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </aside>
  );
}
