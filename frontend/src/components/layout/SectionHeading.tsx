interface SectionHeadingProps {
  id: string;
  index?: string;
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  highlight,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <header
      className={`flex max-w-3xl flex-col gap-5 ${
        isCentered
          ? "mx-auto items-center text-center"
          : "items-start text-left"
      } ${className}`}
    >
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="h-px w-8 bg-[var(--color-primary)]"
        />

        <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-primary-soft)] sm:text-sm">
          {index && (
            <span className="mr-2">
              {index} /
            </span>
          )}

          {eyebrow}
        </span>
      </div>

      <h2
        id={id}
        className="text-[clamp(2rem,5vw,4rem)]"
      >
        {title}

        {highlight && (
          <>
            {" "}
            <span className="bg-gradient-to-r from-[var(--color-primary-soft)] to-[var(--color-accent)] bg-clip-text text-transparent">
              {highlight}
            </span>
          </>
        )}
      </h2>

      {description && (
        <p className="max-w-2xl text-base leading-relaxed text-[var(--color-text-secondary)] sm:text-lg">
          {description}
        </p>
      )}

      <div
        aria-hidden="true"
        className="h-px w-24 bg-gradient-to-r from-[var(--color-primary)] via-[var(--color-accent)] to-transparent"
      />
    </header>
  );
}