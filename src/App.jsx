import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Contact from './components/Contact';

// Page is capped at a "normal 16:9 monitor" reference width. Past that,
// the extra space becomes side margin — the sidebar and corkboard don't
// grow any larger on ultrawide screens.
export default function App() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--sidebar-bg)' }}>
      <div className="max-w-[1920px] mx-auto flex flex-col lg:flex-row">
        <Sidebar />

        <main className="flex-1 p-3 sm:p-6 lg:p-8 min-w-0">
          <div className="wood-frame corkboard overflow-hidden">
            <div className="lamp-glow" />
            <div className="relative z-10">
              <Hero />
              <About />
              <Projects />
              <section className="w-full px-6 md:px-10 py-16 pb-28 flex flex-wrap items-center justify-center gap-16">
                <Resume />
                <Contact />
              </section>
            </div>
          </div>
          <footer className="text-center font-mono text-[10px] text-[var(--card-cream)]/50 py-6">
            built with vite + react + tailwind
          </footer>
        </main>
      </div>
    </div>
  );
}
