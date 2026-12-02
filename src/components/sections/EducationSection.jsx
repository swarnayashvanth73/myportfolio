import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, BookOpen } from 'lucide-react';
import { EDUCATION_HISTORY } from '../../data/portfolioData';
import { SectionHeader } from '../common/SectionHeader';

export function EducationSection() {
  return (
    <section id="education" className="py-20 sm:py-28 bg-[#030712]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Education"
          title="Academic background & CSE foundations"
          subtitle="Building strong engineering depth through structured Computer Science coursework and hands-on lab work."
        />

        <div className="mt-12 relative space-y-6 before:hidden md:before:block before:absolute before:left-6 before:top-4 before:bottom-4 before:w-px before:bg-gradient-to-b before:from-cyan-400 before:via-blue-500/50 before:to-transparent">
          {EDUCATION_HISTORY.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative md:pl-16"
            >
              {/* Timeline Node */}
              <div className="hidden md:flex absolute left-0 top-6 w-12 h-12 rounded-2xl bg-[#070D1F] border border-cyan-400/40 text-cyan-300 items-center justify-center shadow-lg shadow-cyan-500/10">
                <GraduationCap className="w-5 h-5" />
              </div>

              <div className="glass-card rounded-2xl border border-slate-800 hover:border-blue-500/40 p-6 sm:p-8 transition-colors">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-400/25 mb-3">
                      <Calendar className="w-3.5 h-3.5" />
                      {edu.period}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                      {edu.degree} — {edu.field}
                    </h3>
                    <p className="mt-1 text-base font-medium text-blue-400 flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span>{edu.institution}</span>
                      <span className="text-slate-600">•</span>
                      <span className="inline-flex items-center gap-1 text-sm text-slate-400">
                        <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                        {edu.location}
                      </span>
                    </p>
                  </div>

                  <span className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-200">
                    {edu.status}
                  </span>
                </div>

                <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                  {edu.description}
                </p>

                <div className="mt-5 pt-5 border-t border-slate-800/80">
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-3">
                    <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                    Key Focus & Coursework
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="px-3 py-1 rounded-lg bg-slate-900/90 border border-slate-800 text-xs text-slate-300"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
