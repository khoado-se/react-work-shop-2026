import { type ReactNode } from "react";
import type { ContactInfoBlock } from "../types";

type ContactInfoPanelProps = {
  blocks: ContactInfoBlock[];
};

const iconByTitle: Record<string, ReactNode> = {
  Address: (
    <svg
      aria-hidden="true"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2" />
    </svg>
  ),
  Phone: (
    <svg
      aria-hidden="true"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.2 19.2 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.7 2.6a2 2 0 0 1-.4 2.1L8 9.8a16 16 0 0 0 6.2 6.2l1.4-1.3a2 2 0 0 1 2.1-.4c.8.4 1.7.6 2.6.7A2 2 0 0 1 22 16.9Z" />
    </svg>
  ),
  "Working Time": (
    <svg
      aria-hidden="true"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  ),
};

export function ContactInfoPanel({ blocks }: ContactInfoPanelProps) {
  return (
    <aside className="grid content-start gap-10 px-8">
      {blocks.map((block) => (
        <div className="flex gap-4" key={block.title}>
          <div className="shrink-0 pt-1">{iconByTitle[block.title] ?? null}</div>
          <div>
            <h3 className="text-2xl font-medium">{block.title}</h3>
            <p className="mt-2">
              {block.content.map((line) => (
                <span className="block" key={line}>
                  {line}
                </span>
              ))}
            </p>
          </div>
        </div>
      ))}
    </aside>
  );
}
