interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex max-w-3xl flex-col ${alignment}`}>
      <span className="inline-flex items-center rounded-full border border-[#54A5FF]/30 bg-[#102642] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#54A5FF]">
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#A9B8CC] sm:text-lg">{description}</p>
      )}
    </div>
  );
}
