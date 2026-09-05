"use client"

import { useState } from "react"
import Image from "next/image"
import { Code2, ExternalLink, Radio, Search, Star, Trophy } from "lucide-react"
import { motion } from "framer-motion"
// Project lists live in /config/projects.ts.
import { projects, type ProjectItem } from "@/config/projects"

function ProjectList({ projects }: { projects: ProjectItem[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {projects.map((p, i) => (
        <motion.article
          key={i}
          className={`
            group relative overflow-hidden rounded-lg
            ${p.featured ? "sm:col-span-2" : ""}
          `}
          style={{
            background: "linear-gradient(180deg, rgba(255,255,255,0.055), rgba(255,255,255,0.025))",
            border: "1px solid var(--widget-border)",
          }}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.04 }}
        >
          {p.image && (
            <div className={`relative overflow-hidden ${p.featured ? "h-40 sm:h-52" : "h-32"}`}>
              <Image
                src={p.image}
                alt=""
                fill
                sizes={p.featured ? "(min-width: 640px) 640px, 100vw" : "(min-width: 640px) 320px, 100vw"}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              {p.demo && (
                <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-black/65 px-2 py-1 backdrop-blur">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-emerald-100">Live</span>
                </div>
              )}
              {p.award && (
                <div className="absolute left-3 bottom-3 flex items-center gap-1.5 rounded-md bg-black/70 px-2 py-1 backdrop-blur">
                  <Trophy size={11} style={{ color: "var(--accent)" }} />
                  <span className="font-mono text-[10px] text-white/85">{p.award}</span>
                </div>
              )}
            </div>
          )}

          <div className="p-4">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="min-w-0">
                <h3 className="text-[14px] font-semibold text-white leading-tight group-hover:text-white/80 transition-colors">
                  {p.title}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  {p.stars !== undefined && (
                    <span className="flex items-center gap-0.5 font-mono text-[10px]" style={{ color: "var(--text-faint)" }}>
                      <Star size={9} className="fill-current" />
                      {p.stars}
                    </span>
                  )}
                  {p.status && (
                    <span
                      className="font-mono text-[9px] uppercase tracking-[0.08em] px-1.5 py-0.5 rounded"
                      style={{
                        color: "var(--text-muted)",
                        border: "1px solid var(--widget-border)",
                      }}
                    >
                      {p.status}
                    </span>
                  )}
                </div>
              </div>
              {p.demo && <Radio size={14} className="flex-none text-emerald-300/80" />}
            </div>

            <p className="text-[12px] leading-relaxed min-h-[4.5rem]" style={{ color: "var(--text-secondary)" }}>
              {p.description}
            </p>

            <div className="flex flex-wrap gap-1.5 mt-3">
              {p.tech.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[9px] uppercase tracking-[0.08em] px-2 py-1 rounded"
                  style={{
                    color: "var(--text-secondary)",
                    border: "1px solid var(--widget-border)",
                    background: "var(--accent-subtle)",
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex gap-2 mt-4">
              {p.demo && (
                <a
                  href={p.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-2 text-[11px] font-medium text-black transition-transform hover:-translate-y-0.5"
                  style={{ background: "var(--accent)" }}
                >
                  <ExternalLink size={12} />
                  Live Demo
                </a>
              )}
              {(p.source || p.link) && (
                <a
                  href={p.source || p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-2 text-[11px] font-medium transition-colors hover:text-white"
                  style={{
                    color: "var(--text-secondary)",
                    border: "1px solid var(--widget-border)",
                    background: "rgba(255,255,255,0.035)",
                  }}
                >
                  <Code2 size={12} />
                  Source
                </a>
              )}
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  )
}

export default function Projects({ compact = false }: { compact?: boolean }) {
  const [tab, setTab] = useState<"personal" | "client">("personal")
  const [query, setQuery] = useState("")
  const { personal: personalProjects, client: clientProjects } = projects
  const activeProjects = tab === "personal" ? personalProjects : clientProjects
  const filteredProjects = activeProjects.filter((p) => {
    const haystack = `${p.title} ${p.description} ${p.tech.join(" ")}`.toLowerCase()
    return haystack.includes(query.toLowerCase())
  })
  const liveCount = personalProjects.filter((p) => p.demo).length

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={compact ? "px-6 py-6" : "py-20 px-6"}
    >
      <p
        className="font-mono text-[10px] uppercase tracking-[0.14em] mb-5"
        style={{ color: "var(--text-muted)" }}
      >
        Projects
      </p>

      <div className="mb-5">
        <h2 className="text-[26px] sm:text-[34px] leading-[0.95] font-semibold tracking-tight text-white">
          Somesh&apos;s live build shelf
        </h2>
        <p className="mt-3 max-w-xl text-[12px] leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          Solana apps, full-stack experiments, and focused web builds with live demos kept one click away.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-[1fr_auto] mb-5">
        <label
          className="flex items-center gap-2 rounded-lg px-3 py-2"
          style={{
            border: "1px solid var(--widget-border)",
            background: "rgba(255,255,255,0.035)",
          }}
        >
          <Search size={13} style={{ color: "var(--text-muted)" }} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search project or tech"
            className="w-full bg-transparent text-[12px] outline-none placeholder:text-white/25"
            style={{ color: "var(--text-secondary)" }}
          />
        </label>
        <div
          className="flex items-center gap-2 rounded-lg px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em]"
          style={{
            color: "var(--text-secondary)",
            border: "1px solid var(--widget-border)",
            background: "var(--accent-subtle)",
          }}
        >
          <Radio size={12} className="text-emerald-300" />
          {liveCount} live demos
        </div>
      </div>

      <div className="flex gap-2 mb-5" style={{ borderBottom: "1px solid var(--separator)" }}>
        {([
          ["personal", "Showcase"],
          ["client", "Open Source"],
        ] as const).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className="font-mono text-[10px] uppercase tracking-[0.1em] pb-2 px-1 transition-colors"
            style={{
              color: tab === key ? "var(--text-primary)" : "var(--text-muted)",
              borderBottom: tab === key ? "1px solid var(--accent)" : "1px solid transparent",
              marginBottom: -1,
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {filteredProjects.length > 0 ? (
        <ProjectList projects={filteredProjects} />
      ) : (
        <div className="rounded-lg px-4 py-8 text-center" style={{ border: "1px solid var(--widget-border)" }}>
          <p className="text-[12px]" style={{ color: "var(--text-secondary)" }}>
            No projects match that search.
          </p>
        </div>
      )}
    </motion.section>
  )
}
