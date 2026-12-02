import { ArrowUp, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#02050D] border-t border-slate-800/80 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-slate-800/80">
          <div>
            <a href="#home" className="inline-flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-slate-950">
                <Terminal className="w-4 h-4" />
              </div>
              <span className="font-display font-bold text-lg text-white">
                {PROFILE.name}
              </span>
            </a>
            <p className="mt-2.5 text-sm text-slate-400 max-w-md">
              {PROFILE.degree} ({PROFILE.year}) · {PROFILE.university}. Crafting clean code in C &
              Python and responsive web experiences in HTML & CSS.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub"
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn"
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.socials.email}
              aria-label="Email"
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-medium text-slate-300 hover:text-white hover:border-blue-500/40 transition-colors"
            >
              Top
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="hover:text-cyan-300 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
          <p className="text-slate-500">
            © {year} {PROFILE.name}. Built with React, Vite, Tailwind CSS & Framer Motion.
          </p>
        </div>
      </div>
    </footer>
  );
}
