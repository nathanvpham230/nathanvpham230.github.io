import PushPin from './PushPin';

export default function Hero() {
  return (
    <section id="top" className="max-w-[1500px] mx-auto px-6 md:px-10 pt-20 pb-8">
      <div className="relative -rotate-1">
        <PushPin color="var(--pin-blue)" style={{ top: -11, left: 40, zIndex: 20 }} />
        <div className="paper-edge p-8">
          <p className="text-base leading-relaxed text-[var(--ink-soft)]">
            I like to build things.a wheter its ______ or _____, ______. Whatever comes to mind, when an idea comes, I dedicate my time
            to it until its finished.
          </p>
        </div>
      </div>
    </section>
  );
}
