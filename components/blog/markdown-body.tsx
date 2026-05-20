import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Components } from "react-markdown";

import { slugifyHeading } from "@/lib/markdown-headings";

type MarkdownBodyProps = {
  content: string;
};

const headingIds = new Map<string, number>();

function headingId(text: string) {
  const base = slugifyHeading(text);
  const count = headingIds.get(base) ?? 0;
  headingIds.set(base, count + 1);
  return count > 0 ? `${base}-${count}` : base;
}

function createHeading(
  Tag: "h2" | "h3"
): Components["h2"] {
  return function Heading({ children, ...props }) {
    const text = String(children ?? "").replace(/\s*#+\s*$/, "");
    const id = headingId(text);
    return (
      <Tag id={id} {...props}>
        {children}
      </Tag>
    );
  };
}

export function MarkdownBody({ content }: MarkdownBodyProps) {
  headingIds.clear();

  return (
    <div className="markdown-body">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: createHeading("h2"),
          h3: createHeading("h3"),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
