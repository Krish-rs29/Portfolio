import { useState } from 'react';
import { ArrowUpRight, Award, Check, Copy, KeyRound, Lock } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { ScrollSection } from './ScrollSection';

export function Projects() {
  const [copiedField, setCopiedField] = useState<'email' | 'password' | null>(null);

  const handleCopy = async (text: string, field: 'email' | 'password') => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const input = document.createElement('input');
      input.value = text;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <ScrollSection
      id="projects"
      indexLabel="03 · Featured Projects"
      displayTitle="PROJECTS"
      heading="Selected systems & shipped products."
      subtitle="From personal finance tooling to hackathon-winning FinTech workflows and containerized Java enterprise systems."
    >
      <div className="grid gap-6 lg:grid-cols-3">
        {PROJECTS.map((project) => (
          <article
            key={project.id}
            className="group flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111114] p-6 transition-all duration-300 hover:border-amber-500/35 hover:bg-[#131317]"
          >
            <div>
              {/* Top Meta Row */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-[11px] font-medium text-amber-400 uppercase">
                  {project.category}
                </span>
                <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 text-[11px] text-zinc-300">
                  {project.status}
                </span>
              </div>

              {/* Highlight Badge (if any) */}
              {project.highlight && (
                <div className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[11px] font-medium text-amber-300">
                  <Award className="h-3.5 w-3.5 shrink-0" />
                  <span>{project.highlight}</span>
                </div>
              )}

              {/* Title & Subtitle */}
              <h3 className="mt-4 text-2xl font-bold tracking-tight text-zinc-50">
                {project.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-zinc-400">{project.subtitle}</p>

              {/* Description */}
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">{project.description}</p>

              {/* Key Highlights */}
              <ul className="mt-5 space-y-2 border-t border-white/[0.06] pt-4">
                {project.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-xs leading-relaxed text-zinc-300"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Public Demo Credentials (VEXA) */}
              {project.demoCredentials && (
                <div className="mt-5 rounded-xl border border-amber-500/20 bg-[#16161a] p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-amber-300 uppercase">
                    <KeyRound className="h-3.5 w-3.5" />
                    <span>Public Demo Credentials</span>
                  </div>

                  <div className="mt-2.5 space-y-2">
                    {/* Demo Email */}
                    <div className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.06] bg-[#0c0c0f] px-2.5 py-1.5">
                      <div className="min-w-0">
                        <span className="block text-[10px] text-zinc-500">Demo Email</span>
                        <span className="block truncate font-mono-tech text-xs text-zinc-200">
                          {project.demoCredentials.email}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(project.demoCredentials!.email, 'email')}
                        className="inline-flex shrink-0 items-center gap-1 rounded border border-white/[0.08] bg-white/[0.04] px-2 py-1 text-[10px] font-medium text-zinc-300 transition-colors hover:border-amber-500/40 hover:text-amber-300"
                        aria-label="Copy demo email"
                      >
                        {copiedField === 'email' ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-400" />
                            <span className="text-emerald-300">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Demo Password */}
                    <div className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.06] bg-[#0c0c0f] px-2.5 py-1.5">
                      <div className="min-w-0">
                        <span className="block text-[10px] text-zinc-500">Demo Password</span>
                        <span className="block truncate font-mono-tech text-xs text-zinc-200">
                          {project.demoCredentials.password}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(project.demoCredentials!.password, 'password')}
                        className="inline-flex shrink-0 items-center gap-1 rounded border border-white/[0.08] bg-white/[0.04] px-2 py-1 text-[10px] font-medium text-zinc-300 transition-colors hover:border-amber-500/40 hover:text-amber-300"
                        aria-label="Copy demo password"
                      >
                        {copiedField === 'password' ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-400" />
                            <span className="text-emerald-300">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Tech Stack */}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/[0.08] bg-[#16161a] px-2 py-0.5 font-mono-tech text-[11px] text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {project.note && (
                <p className="mt-4 flex items-start gap-1.5 text-[11px] leading-relaxed text-zinc-500">
                  <Lock className="mt-0.5 h-3 w-3 shrink-0 text-zinc-500" />
                  <span>{project.note}</span>
                </p>
              )}
            </div>

            {/* Card Footer Action */}
            {project.liveUrl && (
              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/[0.06] pt-5">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 px-3.5 py-2 text-xs font-semibold text-zinc-950 transition-all hover:brightness-110"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </article>
        ))}
      </div>
    </ScrollSection>
  );
}
