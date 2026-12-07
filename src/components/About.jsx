import PushPin from './PushPin';
import { skills } from '../data/projects';

export default function About() {
  return (
    <section id="about" className="w-full max-w-[1200px] mx-auto px-6 md:px-10 py-20">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-10 items-start">
        <div className="flex flex-col gap-12">
          <div className="relative rotate-1">
            <PushPin color="var(--pin-red)" style={{ top: -11, left: 28, zIndex: 20 }} />
            <div className="paper-edge p-3">
              {/* Primary photo: always 4:3, filled edge-to-edge (no letterboxing),
                  regardless of window width — aspect-ratio recomputes the height
                  as the column width changes. Swap the placeholder div below for
                  an <img className="w-full h-full object-cover" /> when ready. */}
              <div className="w-full aspect-[4/3] bg-[var(--card-cream-2)] border border-dashed border-black/20 flex items-center justify-center text-sm font-mono text-[var(--ink-soft)]">
                add photo
              </div>
            </div>
          </div>

          <div className="relative -rotate-1">
            <PushPin color="var(--trace-green)" style={{ top: -11, left: '50%', marginLeft: -11, zIndex: 20 }} />
            <div className="paper-edge p-8">
              <h2 className="font-hand text-4xl mb-4">Toolbelt</h2>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
                {skills.map((s) => (
                  <li
                    key={s}
                    className="font-mono text-sm flex items-center gap-2 text-[var(--ink-soft)]"
                  >
                    <span className="text-[var(--trace-green)]">▸</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="relative -rotate-1 w-full aspect-[2/3]">
          <PushPin color="var(--pin-blue)" style={{ top: -11, left: '50%', marginLeft: -11, zIndex: 20 }} />
          <div className="paper-edge p-8 h-full flex flex-col justify-center">
            <h2 className="font-hand text-4xl mb-4">About</h2>
            <p className="text-base leading-relaxed text-[var(--ink-soft)]">
              Write a few sentences here about your background, what kind of
              problems you like working on, and what got you into hardware
              and firmware. Keep it in your own voice — this is the card
              people read to decide whether to look at the rest of the
              board.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
