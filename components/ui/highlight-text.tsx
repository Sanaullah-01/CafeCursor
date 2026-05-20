import { splitByHighlight } from "@/lib/highlight";

type HighlightTextProps = {
  text: string;
  query?: string;
  className?: string;
};

export function HighlightText({ text, query, className }: HighlightTextProps) {
  const segments = splitByHighlight(text, query ?? "");

  return (
    <span className={className}>
      {segments.map((segment, index) =>
        segment.match ? (
          <mark
            key={`${index}-${segment.text}`}
            className="rounded bg-brand-cyan/25 px-0.5 text-foreground"
          >
            {segment.text}
          </mark>
        ) : (
          <span key={`${index}-${segment.text}`}>{segment.text}</span>
        )
      )}
    </span>
  );
}
