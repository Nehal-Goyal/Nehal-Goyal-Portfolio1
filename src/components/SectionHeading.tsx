interface SectionHeadingProps {
  id: string;
  title: string;
  subtitle?: string;
}

/**
 * Consistent heading block for each portfolio section.
 */
export function SectionHeading({ id, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-8">
      <h2
        id={id}
        className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
