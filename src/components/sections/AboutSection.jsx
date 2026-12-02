import { motion } from 'framer-motion';
import { Terminal, Layout, GraduationCap, Cpu } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, PROFILE } from '../../data/portfolioData';
import { SectionHeader } from '../common/SectionHeader';

const ICONS = {
  Terminal,
  Layout,
  GraduationCap,
  Cpu,
};

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-[#070D1F] border-y border-slate-800/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title="Curious builder turning computer science fundamentals into clean software"
          subtitle="A dedicated undergraduate developer focused on mastering core programming logic and modern web craftsmanship."
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Narrative Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 glass-card rounded-2xl border border-slate-800 p-7 sm:p-8"
          >
            <h3 className="font-display text-xl font-bold text-white mb-4">
              Hello! I&apos;m {PROFILE.name}.
            </h3>
            <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              <p>
                I am currently pursuing my{' '}
                <span className="text-cyan-300 font-medium">{PROFILE.degree}</span> as a{' '}
                <span className="text-white font-medium">{PROFILE.year}</span> student at{' '}
                <span className="text-cyan-300 font-medium">{PROFILE.university}</span>.
              </p>
              <p>
                My engineering journey starts with strong fundamentals: writing structured,
                memory-conscious programs in <span className="text-white font-medium">C</span>,
                solving algorithmic challenges and building automation scripts in{' '}
                <span className="text-white font-medium">Python</span>, and designing clean,
                responsive user interfaces using{' '}
                <span className="text-white font-medium">HTML</span> and{' '}
                <span className="text-white font-medium">CSS</span>.
              </p>
              <p>
                Outside coursework, I enjoy turning ideas into practical mini-projects, refining UI
                aesthetics, and continuously leveling up my problem-solving toolkit for real-world
                software engineering.
              </p>
            </div>
          </motion.div>

          {/* 4 Bento Highlight Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ABOUT_HIGHLIGHTS.map((item, idx) => {
              const Icon = ICONS[item.icon] || Terminal;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="glass-card rounded-2xl border border-slate-800 hover:border-cyan-400/40 p-6 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-cyan-400/25 text-cyan-300 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    {item.label}
                  </p>
                  <h4 className="mt-1 font-display text-lg font-bold text-white">{item.value}</h4>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{item.detail}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
