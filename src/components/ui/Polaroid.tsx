const TAPES = ["bg-rose/35", "bg-lavender", "bg-mint", "bg-butter", "bg-peach"];

export function Polaroid({
  src,
  caption,
  date,
  rotate = 0,
  index = 0,
  className = "",
}: {
  src: string;
  caption: string;
  date?: string;
  rotate?: number;
  index?: number;
  className?: string;
}) {
  return (
    <figure
      className={`relative w-[min(70vw,300px,34svh)] min-w-[200px] shrink-0 bg-white p-3 pb-4 shadow-[0_18px_40px_-12px_rgba(91,58,85,0.35)] ${className}`}
      style={{ rotate: `${rotate}deg` }}
    >
      <span
        className={`absolute -top-3 left-1/2 h-7 w-24 -translate-x-1/2 ${TAPES[index % TAPES.length]} opacity-90`}
        style={{ rotate: `${index % 2 ? 4 : -5}deg` }}
      />
      <img src={src} alt={caption} className="aspect-square w-full object-cover" draggable={false} />
      <figcaption className="mt-3 text-center">
        <span className="block font-hand text-2xl leading-none">{caption}</span>
        {date && <span className="mt-1 block font-display text-xs uppercase tracking-widest text-ink/50">{date}</span>}
      </figcaption>
    </figure>
  );
}
