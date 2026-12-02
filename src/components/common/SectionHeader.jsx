import { motion } from 'framer-motion';

export function SectionHeader({ index, eyebrow, title, subtitle, align = 'left' }) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`max-w-2xl ${isCenter ? 'mx-auto text-center' : 'text-left'}`}
    >
      <div
        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-cyan-400/25 text-xs font-mono text-cyan-300 mb-4 ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        {index && <span className="text-blue-400 font-semibold">{index}</span>}
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
        <span className="uppercase tracking-wider">{eyebrow}</span>
      </div>

      <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-3 text-base sm:text-lg text-slate-400 leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
