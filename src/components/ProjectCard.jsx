import PushPin from './PushPin';
import WashiTape from './WashiTape';

const sizeClasses = {
  '1x1': 'col-span-1 row-span-1',
  '1x2': 'col-span-1 row-span-2',
  '2x1': 'col-span-2 row-span-1',
  '2x2': 'col-span-2 row-span-2',
  '2x3': 'col-span-2 row-span-3',
  '3x2': 'col-span-3 row-span-2',
  '3x1': 'col-span-3 row-span-1',
};

export default function ProjectCard({ project, onClick }) {
  const {
    title,
    tag,
    date,
    tools,
    summary,
    pinColor,
    rotate,
    images,
    size = '1x2',
    attachment = 'pin', // 'pin' (default) or 'tape'
  } = project;

  const hasImages = images && images.length > 0;
  // Wider-than-tall tiles (3x1, 3x2) lay the image beside the text: the
  // image is constrained to the full card HEIGHT and its width follows
  // from its own aspect ratio, so the text column absorbs the remainder.
  const horizontal = size === '3x1' || size === '3x2';
  const imageOnly = size === '1x1'; // mostly image, just a thin title/year strip below
  // A 2x1 tile is only 1 row tall (18rem), so it uses the same tighter
  // compact layout as 1x1 used to — image + title, no room for more.
  const shortRow = size === '2x1';
  const gridClass = sizeClasses[size] || sizeClasses['1x2'];

  // Stacked cards (image on top of text): image always fills the full
  // width; its height follows from the image's own aspect ratio instead
  // of being forced into a fixed box, so it's never letterboxed on
  // either axis. No height cap — the text below shrinks (and clips, via
  // overflow-hidden) to accommodate a tall image instead.
  const FillWidthImage = ({ placeholderHeight }) =>
    hasImages ? (
      <div className="relative w-full shrink-0">
        <img src={images[0]} alt={title} className="w-full h-auto object-contain block" />
        {images.length > 1 && (
          <span className="absolute bottom-1.5 right-1.5 font-mono text-[10px] px-1.5 py-0.5 bg-black/60 text-white rounded-sm">
            +{images.length - 1}
          </span>
        )}
      </div>
    ) : (
      <div
        className={`w-full shrink-0 border border-dashed border-black/20 flex items-center justify-center text-xs font-mono text-[var(--ink-soft)] ${placeholderHeight}`}
      >
        add images
      </div>
    );

  // Side-by-side cards (image beside text): image always fills the full
  // height; its width follows from aspect ratio, capped so it can't
  // crowd out all the text space.
  const FillHeightImage = () =>
    hasImages ? (
      <div className="relative h-full shrink-0 max-w-[48%]">
        <img src={images[0]} alt={title} className="h-full w-auto max-w-full object-contain block" />
        {images.length > 1 && (
          <span className="absolute bottom-1.5 right-1.5 font-mono text-[10px] px-1.5 py-0.5 bg-black/60 text-white rounded-sm">
            +{images.length - 1}
          </span>
        )}
      </div>
    ) : (
      <div className="h-full w-40 shrink-0 border border-dashed border-black/20 flex items-center justify-center text-xs font-mono text-[var(--ink-soft)]">
        add images
      </div>
    );

  return (
    <div
      className={`relative h-full ${gridClass}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {attachment === 'tape' ? (
        <WashiTape
          color={pinColor}
          width={90}
          rotate={-8}
          style={{ top: -14, left: '50%', marginLeft: -45, zIndex: 20 }}
        />
      ) : (
        <PushPin
          color={pinColor}
          style={{ top: -11, left: '50%', marginLeft: -11, zIndex: 20 }}
        />
      )}
      <button
        onClick={onClick}
        className={`paper-edge relative overflow-hidden w-full h-full text-left transition-transform duration-200 hover:-translate-y-1 hover:rotate-0 cursor-pointer ${
          horizontal ? 'flex flex-row gap-4 items-stretch p-4 pt-7' : 'flex flex-col p-4 pt-7'
        }`}
      >
        {horizontal ? (
          <>
            <FillHeightImage />
            <div className="flex-1 min-w-0 min-h-0 overflow-hidden flex flex-col justify-center">
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-mono text-[10px] uppercase tracking-wide text-[var(--ink-soft)]">
                  {tag}
                </span>
                <span className="font-mono text-[10px] text-[var(--ink-soft)]">{date}</span>
              </div>
              <h3 className="font-hand text-3xl leading-tight mb-2 truncate">{title}</h3>
              <p className="text-base leading-relaxed text-[var(--ink-soft)] line-clamp-3">
                {summary}
              </p>
            </div>
          </>
        ) : imageOnly ? (
          <>
            <div className="relative flex-1 min-h-0 mb-1.5">
              {hasImages ? (
                <>
                  <img src={images[0]} alt={title} className="w-full h-full object-contain" />
                  {images.length > 1 && (
                    <span className="absolute bottom-1.5 right-1.5 font-mono text-[10px] px-1.5 py-0.5 bg-black/60 text-white rounded-sm">
                      +{images.length - 1}
                    </span>
                  )}
                </>
              ) : (
                <div className="w-full h-full border border-dashed border-black/20 flex items-center justify-center text-xs font-mono text-[var(--ink-soft)]">
                  add images
                </div>
              )}
            </div>
            <div className="flex items-center justify-between shrink-0">
              <h3 className="font-hand text-base leading-tight truncate">{title}</h3>
              <span className="font-mono text-[10px] text-[var(--ink-soft)] shrink-0 ml-2">
                {date}
              </span>
            </div>
          </>
        ) : shortRow ? (
          <>
            <FillWidthImage placeholderHeight="h-28" />
            <h3 className="font-hand text-xl leading-tight truncate mt-2">{title}</h3>
          </>
        ) : (
          <>
            <FillWidthImage placeholderHeight="h-56" />
            <div className="flex-1 min-h-0 overflow-hidden flex flex-col mt-3">
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-mono text-xs uppercase tracking-wide text-[var(--ink-soft)]">
                  {tag}
                </span>
                <span className="font-mono text-xs text-[var(--ink-soft)]">{date}</span>
              </div>
              <h3 className="font-hand text-3xl leading-tight mb-2">{title}</h3>
              <p className="text-sm leading-relaxed text-[var(--ink-soft)] mb-3 overflow-hidden line-clamp-4">
                {summary}
              </p>
              <div className="flex flex-wrap gap-1.5 mt-auto">
                {tools.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-xs px-2 py-0.5 bg-[var(--card-cream-2)] border border-black/10 rounded-sm"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </>
        )}
      </button>
    </div>
  );
}
