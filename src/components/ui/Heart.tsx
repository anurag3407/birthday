export function Heart({ className = "", fill = "currentColor" }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill={fill}
        d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.4h2c.7-1.2 2.2-2.4 4.3-2.4 3.7 0 5.8 3.8 4.3 7.2C19.5 16.4 12 21 12 21z"
      />
    </svg>
  );
}

export function ChapterHeading({ chapter, title, className = "" }: { chapter: string; title: string; className?: string }) {
  return (
    <div className={`text-center ${className}`}>
      <span
        data-reveal
        className="inline-block rounded-full bg-white/70 px-4 py-1 font-hand text-xl text-rose shadow-sm ring-1 ring-rose/20"
      >
        {chapter}
      </span>
      <h2 data-reveal className="mt-3 font-display text-4xl font-semibold leading-tight md:text-6xl">
        {title}
      </h2>
    </div>
  );
}
