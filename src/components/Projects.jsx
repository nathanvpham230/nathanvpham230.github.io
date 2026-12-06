import { useState } from 'react';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import { projects } from '../data/projects';

// A 1x1 tile is a fixed 27rem x 18rem (3:2 landscape) — sized so that 3
// tiles + gaps fill the corkboard's available width edge-to-edge on a
// normal 16:9 monitor (~1920px, minus sidebar/padding/frame). That tile
// size never changes. The grid is wrapped in a max-width container
// capping it at exactly 5 columns using that same fixed size, so wider
// monitors fit more posts per row rather than bigger posts. Narrower
// windows fit fewer via auto-fill — again, same fixed tile size either
// way. justify-evenly turns any remainder into even gaps rather than
// stretching the tiles.
export default function Projects() {
  const [openId, setOpenId] = useState(null);
  const openProject = projects.find((p) => p.id === openId) || null;

  return (
    <section id="projects" className="w-full px-6 md:px-10 py-16">
      <h2 className="font-hand text-5xl text-center mb-14 text-[var(--card-cream)]">
        Pinned Projects
      </h2>
      <div className="max-w-[2320px] mx-auto">
        <div className="grid gap-x-10 gap-y-20 justify-evenly grid-cols-[repeat(auto-fill,27rem)] auto-rows-[18rem]">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} onClick={() => setOpenId(p.id)} />
          ))}
        </div>
      </div>

      <ProjectModal project={openProject} onClose={() => setOpenId(null)} />
    </section>
  );
}
