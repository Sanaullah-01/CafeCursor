"use client";

import dynamic from "next/dynamic";
import "@uiw/react-md-editor/markdown-editor.css";

const MDEditor = dynamic(() => import("@uiw/react-md-editor"), { ssr: false });

type MdEditorProps = {
  value: string;
  onChange: (value: string) => void;
};

export function MdEditor({ value, onChange }: MdEditorProps) {
  return (
    <div data-color-mode="dark" className="overflow-hidden rounded-lg border border-border">
      <MDEditor height={440} value={value} onChange={(v) => onChange(v ?? "")} />
    </div>
  );
}
