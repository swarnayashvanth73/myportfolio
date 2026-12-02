import { useState } from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck, Calendar, ExternalLink, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS } from '../../data/portfolioData';
import { SectionHeader } from '../common/SectionHeader';
import { Modal } from '../common/Modal';

export function CertificationsSection() {
  const [activeCert, setActiveCert] = useState(null);

  return (
    <section id="certifications" className="py-20 sm:py-28 bg-[#070D1F] border-y border-slate-800/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow="Certifications"
          title="Verified learning & technical credentials"
          subtitle="Structured coursework and hands-on workshops strengthening my programming and web foundations."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -5 }}
              className="glass-card rounded-2xl border border-slate-800 hover:border-cyan-400/40 p-6 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-cyan-400/30 text-cyan-300 flex items-center justify-center">
                    <BadgeCheck className="w-5 h-5" />
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900 border border-slate-700 text-[11px] font-mono text-slate-300">
                    <Calendar className="w-3 h-3 text-cyan-400" />
                    {cert.year}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-white leading-snug">
                  {cert.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-blue-400">{cert.issuer}</p>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed">{cert.summary}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <span className="font-mono text-[11px] text-slate-500">
                  ID: {cert.credentialId}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200 transition-colors cursor-pointer"
                >
                  Inspect
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Certificate Detail Modal */}
      <Modal
        isOpen={Boolean(activeCert)}
        onClose={() => setActiveCert(null)}
        title={activeCert?.title || ''}
        subtitle={activeCert ? `${activeCert.issuer} · ${activeCert.year}` : ''}
        maxWidth="max-w-lg"
      >
        {activeCert && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-slate-950/70 border border-cyan-500/25 flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-cyan-400 shrink-0" />
              <div>
                <p className="text-xs font-mono text-slate-400">Credential Reference</p>
                <p className="font-mono text-sm font-semibold text-white">
                  {activeCert.credentialId}
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{activeCert.summary}</p>
            <div className="flex flex-wrap gap-2">
              {activeCert.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-cyan-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
