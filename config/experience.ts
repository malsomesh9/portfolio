/**
 * experience.ts
 * ─────────────────────────────────────────────────────────────
 *  - `experience`        → full cards shown in the Experience window
 *                          (click one to open a modal with achievements + links).
 *  - `resumeExperience`  → condensed bullets shown on the Résumé window.
 *  - `education`         → single degree entry for the Résumé.
 *  - `teaching`          → free-form bullets for the Teaching section.
 *
 * The two experience lists are separate on purpose: the main site shows
 * every role, while the résumé groups multiple roles into summaries.
 * ─────────────────────────────────────────────────────────────
 */

export interface ExperienceItem {
  company: string
  role: string
  /** e.g. "Jun 2024 – Present" or "2023". */
  period: string
  /** One-line summary shown on the card. */
  description: string
  tech: string[]
  /** Bullet points shown in the modal. */
  achievements: string[]
  /** Optional related links shown at the bottom of the modal. */
  links?: { type: string; url: string; label: string }[]
}

export const experience: ExperienceItem[] = [
  {
    company: "Bitcoin Open Source",
    role: "Open-Source Learner and Contributor",
    period: "2026 – Present",
    description: "Learning Bitcoin internals and looking for meaningful open-source collaboration.",
    tech: ["Bitcoin", "UTXO", "Mempool", "Consensus", "Open Source"],
    achievements: [
      "Currently studying Bitcoin fundamentals including UTXOs, mempool behavior, mining, and consensus.",
      "Preparing for Summer of Bitcoin by reading source, breaking small examples, and documenting what I learn.",
      "Looking to collaborate on Bitcoin and blockchain open-source projects where I can contribute and grow.",
    ],
    links: [
      { type: "github", url: "https://github.com/malsomesh9", label: "github.com/malsomesh9" },
    ],
  },
  {
    company: "Personal Projects",
    role: "Full-Stack Developer",
    period: "2025 – Present",
    description: "Building interview-prep, crypto, ecommerce, and interactive web projects.",
    tech: ["TypeScript", "React", "Java", "Python", "JavaScript"],
    achievements: [
      "Built PlacementPanic, an AI mock interview practice platform for CS students.",
      "Created Dappazon, a blockchain ecommerce clone inspired by Amazon.",
      "Built smaller browser projects such as CoinPulse and Drum Kit to sharpen frontend fundamentals.",
    ],
    links: [
      { type: "github", url: "https://github.com/malsomesh9/PlacementPanic", label: "PlacementPanic" },
      { type: "github", url: "https://github.com/malsomesh9/Dappazon", label: "Dappazon" },
    ],
  },
]

// ── Résumé-only condensed version ────────────────────────────────────

export interface ResumeExperienceItem {
  company: string
  role: string
  period: string
  /** Optional list of sub-companies (e.g. for a contractor umbrella). */
  subRoles?: string[]
  bullets: string[]
}

export const resumeExperience: ResumeExperienceItem[] = [
  {
    company: "Bitcoin Open Source",
    role: "Open-Source Learner and Contributor",
    period: "2026 – Present",
    bullets: [
      "Learning Bitcoin fundamentals including UTXOs, mempool, mining, consensus, and source-level architecture.",
      "Looking to collaborate on Bitcoin and blockchain open-source projects while preparing for Summer of Bitcoin.",
    ],
  },
  {
    company: "Personal Projects",
    role: "Full-Stack Developer",
    period: "2025 – Present",
    bullets: [
      "Built AI interview-prep, crypto dashboard, blockchain ecommerce, and interactive frontend projects.",
      "Work mainly with TypeScript, React, JavaScript, Java, Python, HTML, CSS, and Web3 concepts.",
    ],
  },
]

// ── Education + Teaching ─────────────────────────────────────────────

export interface EducationItem {
  school: string
  degree: string
  period: string
}

export const education: EducationItem = {
  school: "Open Learning",
  degree: "Bitcoin fundamentals, software development, blockchain, and web engineering",
  period: "2025 – Present",
}

export const teaching: string[] = [
  "Share notes, demos, and project learnings through public GitHub repositories.",
  "Documenting Bitcoin, interview-prep, and blockchain learning through hands-on builds.",
]
