import { motion } from 'framer-motion';
import { Code2, Globe, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/portfolioData';
import { SectionHeader } from '../common/SectionHeader';

const CATEGORY_ICONS = {
  Code2,
  Globe,
  Wrench,
};

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 sm:py-28 bg-[#070D1F] border-y border-slate-800/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="Technical Skills"
          title="Languages, web stack & core engineering tools"
          subtitle="Focused mastery in C, Python, HTML, and CSS—backed by computer science fundamentals."
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, catIdx) => {
            const Icon = CATEGORY_ICONS[category.icon] || Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: catIdx * 0.1 }}
                className="glass-card rounded-2xl border border-slate-800 hover:border-cyan-400/35 p-6 sm:p-7 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-400/20 border border-cyan-400/30 text-cyan-300 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {category.title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-400 mb-6">{category.subtitle}</p>

                  <div className="space-y-5">
                    {category.skills.map((skill, skillIdx) => (
                      <div key={skill.name} className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-display font-semibold text-sm sm:text-base text-white">
                              {skill.name}
                            </span>
                            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-blue-500/15 text-cyan-300 border border-cyan-400/20">
                              {skill.tag}
                            </span>
                          </div>
                          <span className="font-mono text-xs text-cyan-300">{skill.level}%</span>
                        </div>

                        <div className="h-2 w-full rounded-full bg-slate-900 overflow-hidden border border-slate-800">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={{ duration: 0.85, delay: skillIdx * 0.12, ease: 'easeOut' }}
                            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
                          />
                        </div>

                        <p className="text-xs text-slate-400">{skill.note}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
