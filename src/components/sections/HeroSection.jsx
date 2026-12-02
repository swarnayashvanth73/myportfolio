import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Code2,
  User,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-hidden bg-[#030712] bg-cyber-grid"
    >
      {/* Electric Blue & Cyan Radial Ambient Glows */}
      <div
        aria-hidden="true"
        className="absolute -top-32 -left-24 w-[480px] h-[480px] rounded-full bg-blue-600/20 blur-[120px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 w-[520px] h-[460px] rounded-full bg-cyan-500/15 blur-[130px] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column — Developer Identity & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-7 text-left"
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/30 text-xs font-mono text-cyan-300 mb-6 shadow-md shadow-cyan-500/5">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span>{PROFILE.availability}</span>
            </div>

            <p className="font-mono text-sm sm:text-base text-blue-400 font-medium mb-2">
              &lt;Hello World /&gt; I&apos;m
            </p>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-[4rem] font-bold tracking-tight text-white leading-[1.06]">
              {PROFILE.name}
            </h1>

            <p className="mt-3 font-display text-xl sm:text-2xl font-semibold bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
              {PROFILE.degree} · {PROFILE.year}
            </p>

            <p className="mt-5 text-base sm:text-lg text-slate-300/90 max-w-2xl leading-relaxed">
              {PROFILE.shortBio}
            </p>

            {/* Quick Tech Stack Pills */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {['C Programming', 'Python', 'HTML5', 'CSS3', 'REVA University'].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg bg-slate-900/80 border border-slate-800 text-xs font-mono text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 shadow-lg shadow-cyan-500/25 hover:-translate-y-0.5 transition-all"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#resume"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-white bg-slate-900/80 border border-slate-700 hover:border-cyan-400/50 hover:bg-slate-800/80 hover:-translate-y-0.5 transition-all"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                View Resume
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-cyan-300 hover:text-white hover:bg-slate-900/60 transition-colors"
              >
                Contact Me
              </a>
            </div>

            {/* Social Links & Location */}
            <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-wrap items-center gap-5 text-sm text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-cyan-400" />
                {PROFILE.university} · {PROFILE.location}
              </span>

              <div className="flex items-center gap-2.5">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub"
                  className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="LinkedIn"
                  className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.socials.email}
                  aria-label="Email"
                  className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column — Attractive Futuristic Profile Card & Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-md">
              {/* Rotating subtle outer ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-blue-500/30 via-cyan-400/10 to-indigo-500/30 blur-xl opacity-75 pointer-events-none"
              />

              {/* Main Glass Profile Frame */}
              <div className="relative glass-card rounded-3xl border border-slate-700/70 p-6 sm:p-7 shadow-2xl shadow-blue-950/50">
                {/* Top Card Header */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                  </div>
                  <span className="font-mono text-[11px] text-cyan-300 bg-cyan-500/10 border border-cyan-400/25 px-2.5 py-0.5 rounded-full">
                    developer.profile
                  </span>
                </div>

                {/* Profile Image Placeholder Container */}
                <div className="relative mx-auto w-52 h-52 sm:w-60 sm:h-60 rounded-2xl p-[2px] bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 shadow-lg shadow-cyan-500/20">
                  <div className="w-full h-full rounded-[14px] bg-[#070D1F] flex flex-col items-center justify-center relative overflow-hidden">
                    {PROFILE.avatarUrl ? (
                      <img
                        src={PROFILE.avatarUrl}
                        alt={PROFILE.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <>
                        {/* Subtle radial backdrop inside avatar */}
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-b from-blue-500/10 via-transparent to-cyan-500/15"
                        />
                        <div className="relative z-10 w-24 h-24 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-400/20 border border-cyan-400/40 flex items-center justify-center mb-3">
                          <User className="w-11 h-11 text-cyan-300" />
                        </div>
                        <span className="relative z-10 font-display text-2xl font-bold tracking-wider text-white">
                          {PROFILE.initials}
                        </span>
                        <span className="relative z-10 mt-1 text-[11px] font-mono text-slate-400">
                          Profile Photo Placeholder
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {/* Identity Footer inside Profile Card */}
                <div className="mt-6 text-center">
                  <h2 className="font-display text-xl font-bold text-white">{PROFILE.name}</h2>
                  <p className="text-xs sm:text-sm text-cyan-300 font-medium mt-0.5">
                    B.Tech CSE (2nd Year) · REVA University
                  </p>
                </div>

                {/* Mini Code Snippet Strip */}
                <div className="mt-5 rounded-xl bg-[#030712]/90 border border-slate-800 p-3.5 font-mono text-xs text-slate-300 space-y-1">
                  <div className="flex items-center justify-between text-[11px] text-slate-500 pb-1 border-b border-slate-800/80">
                    <span className="inline-flex items-center gap-1.5 text-cyan-400">
                      <Code2 className="w-3.5 h-3.5" />
                      stack.config.py
                    </span>
                    <Sparkles className="w-3 h-3 text-blue-400" />
                  </div>
                  <p>
                    <span className="text-blue-400">languages</span> = [
                    <span className="text-cyan-300">&quot;C&quot;</span>,{' '}
                    <span className="text-cyan-300">&quot;Python&quot;</span>]
                  </p>
                  <p>
                    <span className="text-blue-400">web_tech</span> = [
                    <span className="text-cyan-300">&quot;HTML&quot;</span>,{' '}
                    <span className="text-cyan-300">&quot;CSS&quot;</span>]
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
