import { useState } from 'react';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import { projects } from '../data/projects';

// Preserve each post's column width while letting its content determine
// its height. Shorter posts do not stretch to fill their grid row.
export default function Projects() {
  const [openId, setOpenId] = useState(null);
  const openProject = projects.find((p) => p.id === openId) || null;

  return (
    <section id="projects" className="w-full px-6 md:px-10 py-16">
      <h2 className="font-hand text-5xl text-center mb-14 text-[var(--card-cream)]">
        Pinned Projects
      </h2>
      <div className="max-w-[2320px] mx-auto">
        <div className="grid gap-x-10 gap-y-20 justify-evenly items-start grid-cols-[repeat(auto-fill,27rem)] auto-rows-auto">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} onClick={() => setOpenId(p.id)} />
          ))}
        </div>
      </div>

      <ProjectModal project={openProject} onClose={() => setOpenId(null)} />
    </section>
  );
}
