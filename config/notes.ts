/**
 * notes.ts
 * ─────────────────────────────────────────────────────────────
 * Short, informal journal-style notes rendered in the Notes
 * window. Paragraphs are separated by blank lines (\n\n) — single
 * newlines are preserved as line breaks.
 *
 * Sort order is as written — newest first is the convention.
 * ─────────────────────────────────────────────────────────────
 */

export interface NoteItem {
  /** Display date, e.g. "Mar 2026". */
  date: string
  /** Body text. Separate paragraphs with a blank line. */
  body: string
}

export const notes: NoteItem[] = [
  {
    date: "Apr 2026",
    body: `Currently working through Bitcoin fundamentals: UTXOs, mempool behavior, mining, consensus, and how the pieces fit together in real software.

The goal is to become useful in open-source Bitcoin work, not just collect buzzwords.`,
  },
  {
    date: "Apr 2026",
    body: `This portfolio is becoming a public workspace for the projects I am building and the ecosystems I am learning.

Right now the thread running through everything is simple: build useful web apps, understand blockchain systems by touching real code, and keep shipping small, honest projects.`,
  },
]
