import React from "react";

type ArchitecturalFrameProps = {
  children: React.ReactNode;
};

/**
 * Centered architectural layout shell bounded by continuous dotted/dashed
 * vertical guide rails and subtle diagonal-hatch side gutters on md+ viewports.
 */
export function ArchitecturalFrame({ children }: ArchitecturalFrameProps) {
  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[var(--surface-color)]">
      {/* Continuous diagonal-hatch side gutters + guide rails */}
      <div className="relative mx-auto flex w-full max-w-[80rem] justify-center">
        {/* Left hatch gutter */}
        <div
          aria-hidden="true"
          className="hatch-gutter hidden w-8 shrink-0 border-l border-r border-dotted border-neutral-300/80 md:block lg:w-12"
        />

        {/* Main bounded content column (max-w-[72rem]) */}
        <div className="relative min-w-0 w-full max-w-[72rem] border-x border-dotted border-neutral-300/80 bg-white/75 md:border-x-0">
          {children}
        </div>

        {/* Right hatch gutter */}
        <div
          aria-hidden="true"
          className="hatch-gutter hidden w-8 shrink-0 border-l border-r border-dotted border-neutral-300/80 md:block lg:w-12"
        />
      </div>
    </div>
  );
}

type SectionHatchDividerProps = {
  className?: string;
  reverse?: boolean;
};

/**
 * Horizontal architectural band filled with diagonal line hatching separating
 * major page sections.
 */
export function SectionHatchDivider({
  className = "",
  reverse = false,
}: SectionHatchDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`h-8 w-full border-y border-dotted border-neutral-300/80 ${
        reverse ? "hatch-pattern-reverse" : "hatch-divider"
      } ${className}`}
    />
  );
}

type HighlightPhraseProps = {
  children: React.ReactNode;
  className?: string;
};

/**
 * Signature inline headline highlight rendered as a solid accent-colored block
 * with crisp white text that responds instantaneously to the active accent theme.
 */
export function HighlightPhrase({
  children,
  className = "",
}: HighlightPhraseProps) {
  return (
    <span
      className={`inline-block rounded-[3px] bg-[var(--primary-color)] px-2 py-0.5 text-white transition-colors duration-200 ${className}`}
    >
      {children}
    </span>
  );
}
