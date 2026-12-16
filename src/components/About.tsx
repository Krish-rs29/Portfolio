import { Code2, FileCode2, GraduationCap, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { ScrollSection } from './ScrollSection';

export function About() {
  return (
    <ScrollSection
      id="about"
      indexLabel="01 · About Me"
      displayTitle="ABOUT"
      heading={
        <>
          Turning classroom theory into{' '}
          <span className="text-zinc-400">dependable software.</span>
        </>
      }
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
        {/* Left Narrative Column */}
        <div className="lg:col-span-6">
          <div className="space-y-4 text-[15px] leading-relaxed text-zinc-400">
            <p>
              I&apos;m a second-year Computer Science and Engineering undergraduate at{' '}
              <span className="font-medium text-zinc-200">{PROFILE.institution}</span> in
              Chennai, maintaining a{' '}
              <span className="font-medium text-amber-400">{PROFILE.cgpa} CGPA</span>. I enjoy
              taking ambiguous, real-world problems and shaping them into structured,
              user-friendly applications.
            </p>
            <p>
              Rather than stopping at syntax or textbook exercises, I build end-to-end projects to
              understand how frontend interfaces, backend business logic, and relational databases
              work together under real constraints.
            </p>
            <p>
              I&apos;m actively seeking{' '}
              <span className="font-medium text-zinc-200">
                Software Engineering &amp; Full-Stack Internship
              </span>{' '}
              opportunities where I can contribute to production codebases, learn from experienced
              engineers, and ship reliable features.
            </p>
          </div>
        </div>

        {/* Right Bento Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
          {/* Academic Standing Wide Card */}
          <div className="sm:col-span-2 rounded-xl border border-white/[0.08] bg-[#111114] p-6 transition-colors hover:border-white/[0.14]">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-amber-500/25 bg-amber-500/10 text-amber-400">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-medium text-zinc-400">Academic Background</div>
                  <div className="text-base font-semibold text-zinc-100">{PROFILE.degree}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-mono-tech text-2xl font-bold text-amber-400">
                  {PROFILE.cgpa}
                </div>
                <div className="font-mono-tech text-[11px] text-zinc-500">CGPA / 10.0</div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4 text-xs text-zinc-400">
              <span>
                {PROFILE.institution} · {PROFILE.year}
              </span>
              <span className="inline-flex items-center gap-1.5 text-zinc-300">
                <MapPin className="h-3.5 w-3.5 text-amber-400" />
                Chennai, India
              </span>
            </div>
          </div>

          {/* Principle 1 */}
          <div className="rounded-xl border border-white/[0.08] bg-[#111114] p-5 transition-all hover:border-amber-500/30">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-amber-400">
              <Code2 className="h-4 w-4" />
            </div>
            <h3 className="mt-4 text-sm font-semibold text-zinc-100">Practical Engineering</h3>
            <p className="mt-2 text-xs leading-relaxed text-zinc-400">
              Building software around genuine operational needs—from tamper-resistant QR attendance
              to privacy-first financial discovery.
            </p>
          </div>

          {/* Principle 2 */}
          <div className="rounded-xl border border-white/[0.08] bg-[#111114] p-5 transition-all hover:border-amber-500/30">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-orange-400">
              <FileCode2 className="h-4 w-4" />
            </div>
            <h3 className="mt-4 text-sm font-semibold text-zinc-100">Readable Architecture</h3>
            <p className="mt-2 text-xs leading-relaxed text-zinc-400">
              Writing modular TypeScript, clean SQL schemas, and well-documented Java services
              designed to scale and stay maintainable.
            </p>
          </div>
        </div>
      </div>
    </ScrollSection>
  );
}
