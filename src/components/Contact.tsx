import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { ScrollSection } from './ScrollSection';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const input = document.createElement('input');
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <ScrollSection
      id="contact"
      indexLabel="05 · Get In Touch"
      displayTitle="CONTACT"
      heading="Let's build something meaningful together."
      className="relative overflow-hidden border-b-0"
    >
      {/* Subtle Ambient Spotlight */}
      <div className="amber-glow pointer-events-none absolute top-1/2 left-1/2 h-[480px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl" />

      <div className="relative grid items-center gap-10 rounded-2xl border border-white/[0.09] bg-[#111114]/90 p-7 shadow-[0_24px_64px_rgba(0,0,0,0.5)] backdrop-blur-xl md:p-11 lg:grid-cols-12">
        {/* Left Copy */}
        <div className="lg:col-span-7">
          <p className="max-w-xl text-[15px] leading-relaxed text-zinc-400">
            I&apos;m actively looking for{' '}
            <span className="font-medium text-zinc-200">
              Software Engineering &amp; Full-Stack Internships
            </span>{' '}
            and collaborative engineering projects. If you value clarity, ownership, and clean
            execution, I&apos;d love to hear from you.
          </p>

          <div className="mt-7 flex flex-wrap gap-6 text-xs text-zinc-400">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-amber-400" />
              <span>{PROFILE.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>Available for Summer / Part-Time Internships</span>
            </div>
          </div>
        </div>

        {/* Right Direct Inquiry Card */}
        <div className="lg:col-span-5">
          <div className="rounded-xl border border-white/[0.08] bg-[#16161a] p-6">
            <div className="text-xs font-medium text-zinc-400">Direct Email</div>

            <div className="mt-2.5 flex items-center justify-between gap-2 rounded-lg border border-white/[0.08] bg-[#0c0c0f] px-3.5 py-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="truncate font-mono-tech text-xs text-zinc-200 transition-colors hover:text-amber-300 sm:text-sm"
              >
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-zinc-300 transition-colors hover:border-amber-500/40 hover:text-amber-300"
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-5 grid gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-all hover:brightness-110"
              >
                <Mail className="h-4 w-4" />
                <span>Send an Email</span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-zinc-200 transition-all hover:border-amber-500/40 hover:bg-white/[0.06]"
              >
                <span>Connect on LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-zinc-200 transition-all hover:border-amber-500/40 hover:bg-white/[0.06]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub Profile</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </ScrollSection>
  );
}
