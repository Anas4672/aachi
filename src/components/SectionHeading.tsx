interface SectionHeadingProps {
  headingId?: string;
  eyebrow?: string;
  tamilEyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  headingId,
  eyebrow,
  tamilEyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const alignmentClasses =
    align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex max-w-2xl flex-col gap-2.5 ${alignmentClasses}`}>
      {(eyebrow || tamilEyebrow) && (
        <div className="inline-flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B7472A]">
          {eyebrow && <span>{eyebrow}</span>}
          {eyebrow && tamilEyebrow && (
            <span aria-hidden="true" className="text-[#E7A33E]">
              •
            </span>
          )}
          {tamilEyebrow && (
            <span lang="ta" className="font-tamil normal-case tracking-normal text-[#5C514B]">
              {tamilEyebrow}
            </span>
          )}
        </div>
      )}
      <h2
        id={headingId}
        className="font-display text-2xl font-semibold tracking-tight text-[#29211D] sm:text-3xl lg:text-4xl"
      >
        {title}
      </h2>
      {description && (
        <p className="text-base leading-relaxed text-[#5C514B] sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
