/**
 * links.ts
 * ─────────────────────────────────────────────────────────────
 * Curated external reading list shown in the LinksWidget on the
 * desktop. Each entry is an outbound link with a short tag used
 * for display only.
 * ─────────────────────────────────────────────────────────────
 */

export interface LinkItem {
  title: string
  author: string
  url: string
  /** Freeform short label displayed under the author (e.g. "rust"). */
  tag: string
}

export const links: LinkItem[] = [
  { title: "Developer Guide",        author: "Bitcoin Core",    url: "https://developer.bitcoin.org/devguide/",                 tag: "bitcoin" },
  { title: "Mastering Bitcoin",      author: "Andreas M. Antonopoulos", url: "https://github.com/bitcoinbook/bitcoinbook",       tag: "bitcoin" },
  { title: "Summer of Bitcoin",      author: "Summer of Bitcoin", url: "https://www.summerofbitcoin.org/",                       tag: "oss" },
  { title: "React Docs",             author: "React",           url: "https://react.dev/learn",                                 tag: "frontend" },
  { title: "Solana Program Library", author: "Solana Labs",     url: "https://spl.solana.com",                                  tag: "solana" },
]
