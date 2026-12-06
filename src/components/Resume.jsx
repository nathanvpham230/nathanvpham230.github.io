import PushPin from './PushPin';

export default function Resume() {
  return (
    <div id="resume" className="relative w-full max-w-md rotate-1">
      <PushPin color="var(--pin-blue)" style={{ top: -11, left: '50%', marginLeft: -11, zIndex: 20 }} />
      <div className="paper-edge p-8 text-center">
        <h2 className="font-hand text-3xl mb-2">Resume</h2>
        <p className="text-sm text-[var(--ink-soft)] mb-6">
          The full write-up: experience, education, and the boring-but-important stuff.
        </p>
        <a
          href="/resume.pdf"
          download
          className="inline-block font-mono text-xs uppercase tracking-wide px-5 py-2.5 bg-[var(--ink)] text-[var(--card-cream)] hover:bg-[var(--ink-soft)] transition-colors"
        >
          Download PDF
        </a>
        <p className="font-mono text-[10px] text-[var(--ink-soft)]/70 mt-3">
          drop resume.pdf into /public to activate this link
        </p>
      </div>
    </div>
  );
}
