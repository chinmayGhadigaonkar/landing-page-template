import React from "react";

type ArchitecturalFrameProps = {
  children: React.ReactNode;
};

/**
 * Centered architectural layout shell bounded by crisp continuous dotted
 * vertical guide rails matching the reference template.
 */
export function ArchitecturalFrame({ children }: ArchitecturalFrameProps) {
  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-white">
      <div className="relative mx-auto w-full max-w-[72rem] border-x border-dotted border-neutral-300/90 bg-white">
        {children}
      </div>
    </div>
  );
}

type SectionHatchDividerProps = {
  className?: string;
  reverse?: boolean;
};

/**
 * Subtle hairline dotted separator between major page sections.
 */
export function SectionHatchDivider({
  className = "",
}: SectionHatchDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`h-px w-full border-t border-dotted border-neutral-300/90 ${className}`}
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
