/**
 * terminal.ts
 * ─────────────────────────────────────────────────────────────
 * Payloads for the interactive Terminal window. Each entry is the
 * content printed by a command or a virtual file. Lines are shown
 * verbatim — an empty string renders as a blank line.
 * ─────────────────────────────────────────────────────────────
 */

export interface TerminalConfig {
  /** Content of `cat about.txt`. */
  about: string[]
  /** Content of `cat skills.txt`. */
  skills: string[]
  /** Content of `cat experience.txt`. */
  experience: string[]
  /** Content of `cat contact.txt`. */
  contact: string[]
  /** Content of `cat resume.pdf`. */
  resume: string[]
  /** Output of `whoami`. */
  whoami: string[]
  /** Fake JSON returned by `curl github.com/<user>`. */
  githubJson: string
}

export const terminal: TerminalConfig = {
  about: [
    "Name:   Somesh Mal",
    "Base:   India",
    "Role:   Blockchain & Full-Stack Developer",
    "",
    "I build web apps, AI interview tools,",
    "and blockchain experiments while learning Bitcoin.",
  ],
  skills: [
    "Languages:  Java · JavaScript · TypeScript · Python · HTML · CSS",
    "Frontend:   React · React Native · Next.js · Astro · TailwindCSS",
    "Bitcoin:    UTXO · Mempool · Mining · Consensus",
    "Blockchain: Web3 · Smart Contracts",
    "Tools:      Git · GitHub · VS Code · Vercel",
  ],
  experience: [
    "Bitcoin OSS       2026 – Present   Open-Source Learner",
    "Personal Projects 2025 – Present   Full-Stack Developer",
  ],
  contact: [
    "email:    malsomesh9@gmail.com",
    "github:   github.com/malsomesh9",
    "twitter:  x.com/Somesh215714770",
    "linkedin: linkedin.com/in/somesh-mal-5940b6301",
  ],
  resume: [
    "Resume link not added yet.",
    "Email Somesh for the latest copy:",
    "→ malsomesh9@gmail.com",
  ],
  whoami: [
    "Somesh Mal",
    "Blockchain & Full-Stack Developer · India",
    "",
    "Building practical web apps and learning",
    "Bitcoin/blockchain systems in public.",
  ],
  githubJson: `{"login":"malsomesh9","name":"Somesh Mal","twitter":"Somesh215714770","public_repos":17}`,
}
