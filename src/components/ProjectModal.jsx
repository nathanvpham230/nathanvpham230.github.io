import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  const [activeImage, setActiveImage] = useState(0);

  // Reset to the first image whenever a new project is opened
  useEffect(() => {
    setActiveImage(0);
  }, [project]);

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  if (!project) return null;

  const { title, tag, date, tools, summary, details, links, images, pinColor } = project;
  const hasImages = images && images.length > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
      style={{ background: 'rgba(20, 14, 8, 0.75)' }}
      onClick={onClose}
    >
      <div
        className="paper-edge relative w-full max-w-2xl max-h-[85vh] overflow-y-auto p-6 sm:p-8 rotate-0"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center bg-[var(--ink)] text-[var(--card-cream)] hover:bg-[var(--ink-soft)] transition-colors z-10"
        >
          <X size={16} />
        </button>

        {/* Gallery */}
        <div className="relative mb-5">
          {hasImages ? (
            <>
              <img
                src={images[activeImage]}
                alt={`${title} — image ${activeImage + 1}`}
                className="w-full h-64 sm:h-80 object-contain bg-[var(--card-cream-2)] border border-black/10"
              />
              {images.length > 1 && (
                <>
                  <button
                    onClick={() =>
                      setActiveImage((i) => (i - 1 + images.length) % images.length)
                    }
                    aria-label="Previous image"
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={() => setActiveImage((i) => (i + 1) % images.length)}
                    aria-label="Next image"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70"
                  >
                    <ChevronRight size={18} />
                  </button>
                  <div className="flex gap-1.5 mt-2 overflow-x-auto pb-1">
                    {images.map((src, i) => (
                      <button
                        key={src}
                        onClick={() => setActiveImage(i)}
                        className="shrink-0 w-14 h-10 border-2 overflow-hidden"
                        style={{
                          borderColor: i === activeImage ? pinColor : 'transparent',
                        }}
                      >
                        <img src={src} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </>
              )}
            </>
          ) : (
            <div className="w-full h-64 sm:h-80 border border-dashed border-black/20 flex items-center justify-center text-xs font-mono text-[var(--ink-soft)]">
              add images to the gallery
            </div>
          )}
        </div>

        <div className="flex items-center justify-between mb-1">
          <span className="font-mono text-[10px] uppercase tracking-wide text-[var(--ink-soft)]">
            {tag}
          </span>
          <span className="font-mono text-[10px] text-[var(--ink-soft)]">{date}</span>
        </div>

        <h2 className="font-hand text-4xl mb-3">{title}</h2>

        <p className="text-sm leading-relaxed text-[var(--ink-soft)] mb-4">{summary}</p>

        {details && (
          <div className="text-sm leading-relaxed text-[var(--ink-soft)] mb-4 whitespace-pre-line border-t border-black/10 pt-4">
            {details}
          </div>
        )}

        <div className="flex flex-wrap gap-1.5 mb-4">
          {tools.map((t) => (
            <span
              key={t}
              className="font-mono text-[10px] px-2 py-0.5 bg-[var(--card-cream-2)] border border-black/10 rounded-sm"
            >
              {t}
            </span>
          ))}
        </div>

        {links && links.length > 0 && (
          <div className="flex gap-4 border-t border-black/10 pt-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs underline decoration-dashed underline-offset-2 hover:opacity-70"
              >
                {l.label} →
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
