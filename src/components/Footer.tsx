import { ArrowUpRight, Github, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-[#09090b] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-amber-500/25 bg-amber-500/10 font-mono-tech text-xs font-semibold text-amber-400">
            {PROFILE.monogram}
          </span>
          <div>
            <p className="text-sm font-medium text-zinc-200">
              {PROFILE.name} <span className="text-zinc-600">·</span>{' '}
              <span className="text-zinc-400">Chennai, India</span>
            </p>
            <p className="text-xs text-zinc-500">
              &copy; {new Date().getFullYear()} {PROFILE.name}. Built with React, TypeScript &amp; Tailwind CSS.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-amber-400"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Email</span>
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 transition-colors hover:text-amber-400"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-amber-400"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
