/**
 * skills.ts
 * ─────────────────────────────────────────────────────────────
 * Skills grouped by category. Keys become category labels on the
 * left; values become the chip list on the right.
 *
 * Add, remove, or rename categories freely — the Résumé section
 * iterates over Object.entries(skills), so the UI adapts.
 * ─────────────────────────────────────────────────────────────
 */

export type Skills = Record<string, string[]>

export const skills: Skills = {
  "Languages":         ["Java", "JavaScript", "TypeScript", "Python", "HTML", "CSS"],
  "Frontend":          ["React", "React Native", "Next.js", "Astro", "TailwindCSS"],
  "Blockchain":        ["Bitcoin", "UTXO", "Mempool", "Consensus", "Web3", "Smart Contracts"],
  "Tools":             ["Git", "GitHub", "VS Code", "Vercel"],
}
