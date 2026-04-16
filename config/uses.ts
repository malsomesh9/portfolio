/**
 * uses.ts
 * ─────────────────────────────────────────────────────────────
 * Data for the /uses-style window. Group your tools by category;
 * each item has a name and an optional short note.
 *
 * Categories and counts are fully flexible — the UI iterates over
 * whatever you provide.
 * ─────────────────────────────────────────────────────────────
 */

export interface UseItem {
  name: string
  /** Optional short descriptor shown in the faint mono style. */
  note?: string
}

export interface UseGroup {
  category: string
  items: UseItem[]
}

export const uses: UseGroup[] = [
  {
    category: "Hardware",
    items: [
      { name: "Laptop", note: "daily build machine" },
      { name: "Phone", note: "testing mobile flows" },
      { name: "Headphones", note: "focus mode" },
    ],
  },
  {
    category: "Editor",
    items: [
      { name: "VS Code", note: "daily driver" },
    ],
  },
  {
    category: "Terminal",
    items: [
      { name: "iTerm2" },
      { name: "zsh + Starship", note: "prompt" },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "GitHub", note: "code and learning log" },
      { name: "Vercel", note: "deploys" },
      { name: "Figma", note: "UI experiments" },
    ],
  },
  {
    category: "Stack defaults",
    items: [
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "React", note: "web and mobile" },
      { name: "Next.js", note: "web apps" },
      { name: "Python", note: "scripts and learning" },
    ],
  },
]
