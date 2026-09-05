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
  award?: string
  featured?: boolean
  image?: string
  demo?: string
  source?: string
  link?: string
}

export interface ProjectsConfig {
  personal: ProjectItem[]
  client: ProjectItem[]
}

export const projects: ProjectsConfig = {
  personal: [
    {
      title: "Onyx",
      description: "Polymarket-style prediction markets on Solana with fast gas-free swaps on an ephemeral rollup and trustless oracle settlement.",
      tech: ["Rust", "TypeScript", "Next.js", "Solana"],
      award: "2nd / 247 · TxODDS World Cup",
      featured: true,
      image: "/projects/onyx-black.webp",
      demo: "https://onyx.somesh.tech/",
    },
    {
      title: "Slipstream",
      description: "Perpetual-futures order book on Solana with sub-second matching and collateral secured on L1.",
      tech: ["Rust", "TypeScript", "Next.js", "MagicBlock"],
      award: "$4,000 Solana Foundation Grant",
      featured: true,
      image: "/projects/banner-slipstream.webp",
      demo: "https://slipstream.somesh.tech/landing",
    },
    {
      title: "FlappyBird On-chain",
      description: "Fully on-chain FlappyBird game built with the MagicBlock engine on Solana, with real-time gameplay and on-chain state transitions.",
      tech: ["Rust", "TypeScript", "Next.js", "Game"],
      image: "/projects/flapp(2).webp",
      demo: "https://flappy-bird.somesh.tech/",
    },
    {
      title: "NFT Marketplace",
      description: "Full-stack NFT marketplace on Solana devnet using Anchor programs, MPL Core, Cloudflare Workers, Hono, and Irys storage.",
      tech: ["Rust", "TypeScript", "Next.js", "Cloudflare"],
      image: "/projects/nftmarketplace.webp",
      demo: "https://marketplace.somesh.tech/marketplace",
    },
    {
      title: "RouteX",
      description: "Solana RPC load balancer with slot-freshness scoring, weighted routing, automatic failover, and Yellowstone gRPC integration.",
      tech: ["Rust", "TypeScript", "Docker", "RPC"],
      image: "/projects/routex.webp",
      demo: "https://routex.somesh.tech/",
    },
    {
      title: "Sketch-Flow",
      description: "Peer-to-peer collaborative drawing app with real-time sync powered by WebSockets and Cloudflare Durable Objects.",
      tech: ["Next.js", "TypeScript", "Node.js", "Realtime"],
      stars: 11,
      image: "/projects/sketch-flow.webp",
      demo: "https://sketch-flow.somesh.tech/",
    },
    {
      title: "Medium Clone",
      description: "End-to-end publishing platform with authentication, a rich editor, public feeds, and a clean reading experience.",
      tech: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
      image: "/projects/medium.webp",
      demo: "https://medium.somesh.tech/",
    },
    {
      title: "Anchor Programs",
      description: "Collection of Solana programs covering escrow, lending, and CPI patterns, with tests built around LiteSVM.",
      tech: ["Rust", "TypeScript", "Anchor", "Solana"],
      image: "/projects/solana.svg",
      status: "Code",
    },
    {
      title: "PlacementPanic",
      description: "AI mock interview practice platform for CS students with feedback workflows for reducing interview anxiety.",
      tech: ["TypeScript", "AI", "Web App"],
      source: "https://github.com/malsomesh9/PlacementPanic",
    },
    {
      title: "Dappazon",
      description: "Amazon-inspired ecommerce clone integrated with blockchain interactions.",
      tech: ["Blockchain", "Web3", "Ecommerce"],
      source: "https://github.com/malsomesh9/Dappazon",
    },
    {
      title: "CoinPulse",
      description: "Crypto-focused dashboard experiment for tracking market movement and presenting coin data cleanly.",
      tech: ["CSS", "JavaScript", "Crypto"],
      source: "https://github.com/malsomesh9/CoinPulse",
    },
    {
      title: "Drum Kit",
      description: "Interactive browser-based drum kit built while sharpening DOM, event, and audio fundamentals.",
      tech: ["HTML", "CSS", "JavaScript"],
      source: "https://github.com/malsomesh9/Drum-Kit",
    },
  ],

  client: [
    {
      title: "Bitshala Website V2",
      description: "Contributed to the Bitshala website codebase built with Astro and Tailwind.",
      tech: ["Astro", "TailwindCSS", "Web"],
      source: "https://github.com/malsomesh9/website-v2",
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
    name: "Onyx",
    desc: "Prediction-market interface and Solana program work with gas-free rollup execution and oracle-based settlement.",
  },
  {
    name: "Slipstream",
    desc: "Solana perpetual-futures order book with sub-second matching and L1 collateral security.",
  },
  {
    name: "RouteX",
    desc: "RPC load balancer concept using freshness-aware scoring, weighted routing, and automatic failover.",
  },
  {
    name: "PlacementPanic",
    desc: "AI mock interview practice platform for CS students, focused on structured practice, feedback, and interview confidence.",
  },
]
