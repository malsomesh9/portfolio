/**
 * siteConfig.ts
 * ─────────────────────────────────────────────────────────────
 * Identity, social profiles, contact details, and page metadata.
 *
 * 👉 This is the FIRST file to edit when forking the template.
 * Everything else (projects, experience, skills, blogs) lives in
 * its own file inside /config so the data stays easy to maintain.
 * ─────────────────────────────────────────────────────────────
 */

// ── Types ───────────────────────────────────────────────────────────

export interface Personal {
  firstName: string
  lastName: string
  fullName: string
  /** Two-letter badge shown in the mobile status bar (e.g. "JD"). */
  initials: string
  /** Short role shown under your name in the Hero (e.g. "Frontend Engineer"). */
  role: string
  /** Longer title shown on the résumé header. */
  shortRole: string
  /** One-paragraph bio shown in the Hero. */
  tagline: string
  /** "City, Country" — displayed in Hero footer and résumé header. */
  location: string
  age: number | string
  /** Path (in /public) to your avatar image. */
  avatar: string
  /** Handle shown next to the avatar (no @). */
  username: string
}

export interface Social {
  github: string
  twitter: string
  linkedin: string
  /** Medium, Hashnode, personal blog, etc. */
  blog: string
  /** Bare GitHub username used in labels + API calls. */
  githubUsername: string
  /** Twitter/X handle, no @. */
  twitterHandle: string
  /** LinkedIn profile slug, shown in contact labels. */
  linkedinHandle: string
}

export interface ContactRow {
  icon: "mail" | "calendar" | "twitter" | "github" | "linkedin"
  href: string
  label: string
  /** Short monospaced value shown on the right of each row. */
  mono: string
}

export interface Contact {
  email: string
  calendar: string
  heading: string
  subheading: string
  rows: ContactRow[]
}

export interface Seo {
  title: string
  description: string
}

export interface Features {
  /** If true, the arrow-arrow-b-a Konami code triggers an easter egg overlay. */
  konami: boolean
}

export interface SiteConfig {
  personal: Personal
  social: Social
  contact: Contact
  seo: Seo
  /** URL to an external résumé (Notion page, Google Doc, hosted PDF). */
  resumeLink: string
  features: Features
}

// ── EDIT BELOW ──────────────────────────────────────────────────────

export const siteConfig: SiteConfig = {
  personal: {
    firstName: "Somesh",
    lastName: "Mal",
    fullName: "Somesh Mal",
    initials: "SM",
    role: "Blockchain & Full-Stack Developer",
    shortRole: "Bitcoin, Blockchain, and Full-Stack Developer",
    tagline:
      "I build web apps, AI interview tools, and blockchain experiments while learning Bitcoin fundamentals in public.",
    location: "India",
    age: "Learning",
    avatar: "/avatar.png",
    username: "malsomesh9",
  },

  social: {
    github: "https://github.com/malsomesh9",
    twitter: "https://x.com/Somesh215714770",
    linkedin: "https://www.linkedin.com/in/somesh-mal-5940b6301",
    blog: "",
    githubUsername: "malsomesh9",
    twitterHandle: "Somesh215714770",
    linkedinHandle: "somesh-mal-5940b6301",
  },

  contact: {
    email: "malsomesh9@gmail.com",
    calendar: "mailto:malsomesh9@gmail.com",
    heading: "Let's Connect",
    subheading: "Open to Bitcoin and blockchain open-source collaboration, internships, freelance work, and ambitious build ideas.",
    rows: [
      { icon: "mail",     href: "mailto:malsomesh9@gmail.com",           label: "Email",           mono: "malsomesh9@gmail.com" },
      { icon: "calendar", href: "mailto:malsomesh9@gmail.com",           label: "Start a project", mono: "email me" },
      { icon: "twitter",  href: "https://x.com/Somesh215714770",         label: "X / Twitter",     mono: "@Somesh215714770" },
      { icon: "linkedin", href: "https://www.linkedin.com/in/somesh-mal-5940b6301", label: "LinkedIn", mono: "somesh-mal" },
      { icon: "github",   href: "https://github.com/malsomesh9",         label: "GitHub",          mono: "malsomesh9" },
    ],
  },

  seo: {
    title: "Somesh Mal — Portfolio",
    description: "Bitcoin, blockchain, full-stack projects, writing, and contact details for Somesh Mal.",
  },

  resumeLink: "mailto:malsomesh9@gmail.com?subject=Resume%20request",

  features: {
    konami: false,
  },
}
