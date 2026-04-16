/**
 * projects.ts
 * ─────────────────────────────────────────────────────────────
 * All projects shown in the Projects window.
 * Split into two lists: `personal` (side projects) and `client`
 * (paid / contracted work). Both use the same ProjectItem shape.
 *
 *  - `tech`   → array of tags rendered beneath the description.
 *  - `stars`  → optional — shown next to the title if present.
 *  - `status` → optional — rendered as a pill (e.g. "Paused").
 * ─────────────────────────────────────────────────────────────
 */

export interface ProjectItem {
  title: string
  description: string
  tech: string[]
  status?: string
  stars?: number
  link: string
}

export interface ProjectsConfig {
  personal: ProjectItem[]
  client: ProjectItem[]
}

export const projects: ProjectsConfig = {
  personal: [
    {
      title: "PlacementPanic",
      description: "AI mock interview practice platform for CS students with feedback workflows for reducing interview anxiety.",
      tech: ["TypeScript", "AI", "Web App"],
      link: "https://github.com/malsomesh9/PlacementPanic",
    },
    {
      title: "Dappazon",
      description: "Amazon-inspired ecommerce clone integrated with blockchain interactions.",
      tech: ["Blockchain", "Web3", "Ecommerce"],
      link: "https://github.com/malsomesh9/Dappazon",
    },
    {
      title: "CoinPulse",
      description: "Crypto-focused dashboard experiment for tracking market movement and presenting coin data cleanly.",
      tech: ["CSS", "JavaScript", "Crypto"],
      link: "https://github.com/malsomesh9/CoinPulse",
    },
    {
      title: "Drum Kit",
      description: "Interactive browser-based drum kit built while sharpening DOM, event, and audio fundamentals.",
      tech: ["HTML", "CSS", "JavaScript"],
      link: "https://github.com/malsomesh9/Drum-Kit",
    },
  ],

  client: [
    {
      title: "Bitshala Website V2",
      description: "Contributed to the Bitshala website codebase built with Astro and Tailwind.",
      tech: ["Astro", "TailwindCSS", "Web"],
      link: "https://github.com/malsomesh9/website-v2",
    },
  ],
}

/** Résumé-only condensed project highlights (short names + long descriptions). */
export interface ResumeProjectItem {
  name: string
  desc: string
}

export const resumeProjects: ResumeProjectItem[] = [
  {
    name: "PlacementPanic",
    desc: "AI mock interview practice platform for CS students, focused on structured practice, feedback, and interview confidence.",
  },
  {
    name: "Dappazon",
    desc: "Amazon-inspired blockchain ecommerce clone exploring Web3 application patterns.",
  },
  {
    name: "CoinPulse",
    desc: "Crypto dashboard project for presenting market data in a focused, approachable interface.",
  },
]
