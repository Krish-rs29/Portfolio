import { ArrowRight, ArrowUpRight, Database, Github, Layers, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/[0.06] pt-24 pb-14 md:pt-32 md:pb-20"
    >
      {/* Subtle Architectural Grid & Warm Ambient Glow */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_60%,transparent_100%)]" />
      <div className="amber-glow pointer-events-none absolute -top-24 right-[-10%] h-[520px] w-[520px] rounded-full blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Editorial Headline & CTAs */}
        <div className="lg:col-span-7">
          {/* Availability Indicator */}
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/[0.09] bg-white/[0.03] px-3.5 py-1.5 text-xs text-zinc-300 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
            </span>
            <span className="font-medium text-zinc-200">{PROFILE.availability}</span>
            <span className="text-zinc-600">·</span>
            <span className="text-zinc-400">Chennai, IN</span>
          </div>

          <h1 className="text-4xl font-bold tracking-[-0.035em] text-zinc-50 sm:text-5xl lg:text-[3.65rem] lg:leading-[1.08]">
            Engineering reliable software with{' '}
            <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-orange-500 bg-clip-text text-transparent">
              precision &amp; intent.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-[17px]">
            Hi, I&apos;m <strong className="font-semibold text-zinc-100">{PROFILE.name}</strong> —{' '}
            {PROFILE.intro}
          </p>

          {/* CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-[0_0_24px_rgba(245,158,11,0.28)] transition-all hover:brightness-110 hover:shadow-[0_0_32px_rgba(249,115,22,0.4)]"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-white/[0.03] px-5 py-3 text-sm font-medium text-zinc-100 transition-all hover:border-amber-500/40 hover:bg-white/[0.06]"
            >
              <span>Let&apos;s Connect</span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-zinc-400 transition-colors hover:text-amber-400"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Krishikaa GitHub Profile"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-zinc-400 transition-colors hover:text-amber-400"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Right Column: 3D-Inspired Isometric Architecture Stack Graphic */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md">
            {/* Soft Glow Behind Isometric Layers */}
            <div className="pointer-events-none absolute inset-6 rounded-2xl bg-gradient-to-tr from-amber-500/20 via-orange-500/10 to-transparent blur-2xl" />

            <div className="relative flex flex-col gap-3.5 rounded-2xl border border-white/[0.09] bg-[#111114]/90 p-5 shadow-[0_24px_64px_rgba(0,0,0,0.65)] backdrop-blur-xl">
              {/* Window Top Bar */}
              <div className="flex items-center justify-between border-b border-white/[0.07] pb-3.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
                </div>
                <span className="font-mono-tech text-[11px] text-zinc-500">
                  system.architecture.tsx
                </span>
              </div>

              {/* Layer 1: Client / UI */}
              <div className="group relative rounded-xl border border-white/[0.08] bg-[#16161a] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-500/35">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber-500/25 bg-amber-500/10 text-amber-400">
                      <Layers className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-zinc-100">
                        Interface &amp; Experience
                      </div>
                      <div className="font-mono-tech mt-0.5 text-[11px] text-zinc-500">
                        React · TypeScript · Tailwind
                      </div>
                    </div>
                  </div>
                  <span className="rounded bg-amber-500/10 px-2 py-0.5 font-mono-tech text-[10px] font-medium text-amber-300">
                    UI
                  </span>
                </div>
              </div>

              {/* Layer 2: Backend & Logic */}
              <div className="group relative rounded-xl border border-white/[0.08] bg-[#16161a] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-500/35">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-orange-500/25 bg-orange-500/10 text-orange-400">
                      <Terminal className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-zinc-100">
                        Application &amp; Domain Logic
                      </div>
                      <div className="font-mono-tech mt-0.5 text-[11px] text-zinc-500">
                        Java 21 · Jakarta Servlets · REST
                      </div>
                    </div>
                  </div>
                  <span className="rounded bg-orange-500/10 px-2 py-0.5 font-mono-tech text-[10px] font-medium text-orange-300">
                    API
                  </span>
                </div>
              </div>

              {/* Layer 3: Data & Infra */}
              <div className="group relative rounded-xl border border-white/[0.08] bg-[#16161a] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-500/35">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.04] text-zinc-300">
                      <Database className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-zinc-100">
                        Persistence &amp; Cloud Deploy
                      </div>
                      <div className="font-mono-tech mt-0.5 text-[11px] text-zinc-500">
                        TiDB / MySQL · Docker · Vercel
                      </div>
                    </div>
                  </div>
                  <span className="rounded bg-white/[0.06] px-2 py-0.5 font-mono-tech text-[10px] font-medium text-zinc-300">
                    DB
                  </span>
                </div>
              </div>

              {/* Bottom Status Strip */}
              <div className="flex items-center justify-between border-t border-white/[0.07] pt-3 text-[11px] text-zinc-500">
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>Production-minded engineering</span>
                </span>
                <span className="font-mono-tech text-zinc-400">REC &apos;28</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
