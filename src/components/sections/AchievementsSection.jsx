import { motion } from 'framer-motion';
import { Code, Trophy, Award } from 'lucide-react';
import { ACHIEVEMENTS } from '../../data/portfolioData';
import { SectionHeader } from '../common/SectionHeader';

const ACH_ICONS = {
  Code,
  Trophy,
  Award,
};

export function AchievementsSection() {
  return (
    <section id="achievements" className="py-20 sm:py-28 bg-[#030712]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="Achievements"
          title="Milestones & continuous growth"
          subtitle="Highlights from consistent coding practice, university tech events, and self-initiated software builds."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = ACH_ICONS[item.icon] || Award;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className="relative overflow-hidden glass-card rounded-2xl border border-slate-800 hover:border-blue-500/45 p-7 transition-colors"
              >
                <div
                  aria-hidden="true"
                  className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-cyan-500/10 blur-2xl pointer-events-none"
                />

                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-400/20 border border-cyan-400/30 text-cyan-300 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs text-blue-400 bg-blue-500/10 border border-blue-400/20 px-2.5 py-1 rounded-full">
                    {item.context}
                  </span>
                </div>

                <div className="font-display text-3xl sm:text-4xl font-bold bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                  {item.metric}
                </div>

                <h3 className="mt-2 font-display text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
