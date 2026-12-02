import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Eye, Printer, GraduationCap, Code2, Sparkles } from 'lucide-react';
import { PROFILE, PROJECTS, CERTIFICATIONS } from '../../data/portfolioData';
import { SectionHeader } from '../common/SectionHeader';
import { Modal } from '../common/Modal';

export function ResumeSection() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const handleDownloadResumeText = () => {
    const resumeText = [
      `${PROFILE.name.toUpperCase()}`,
      `${PROFILE.degree} (${PROFILE.year}) — ${PROFILE.university}`,
      `Location: ${PROFILE.location} | Email: ${PROFILE.email}`,
      '',
      'SUMMARY',
      PROFILE.shortBio,
      '',
      'EDUCATION',
      `- ${PROFILE.degree}, ${PROFILE.university} (${PROFILE.year})`,
      '',
      'TECHNICAL SKILLS',
      '- Programming Languages: C, Python',
      '- Web Technologies: HTML5, CSS3',
      '- Fundamentals & Tools: Data Structures, Problem Solving, Git, GitHub, VS Code',
      '',
      'PROJECTS',
      ...PROJECTS.map((p) => `- ${p.title} (${p.techStack.join(', ')}): ${p.summary}`),
      '',
      'CERTIFICATIONS',
      ...CERTIFICATIONS.map((c) => `- ${c.title} — ${c.issuer} (${c.year})`),
    ].join('\n');

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Swarna_Yashvanth_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section id="resume" className="py-20 sm:py-28 bg-[#070D1F] border-y border-slate-800/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="07"
          eyebrow="Resume"
          title="Curriculum vitae & quick summary"
          subtitle="Inspect my structured academic and technical profile inline or export a copy anytime."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-12 glass-card rounded-3xl border border-slate-800 p-6 sm:p-10 shadow-2xl shadow-black/30"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-slate-800">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 text-slate-950 flex items-center justify-center shrink-0">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-white">{PROFILE.name}</h3>
                <p className="text-sm sm:text-base text-cyan-300 font-medium">
                  {PROFILE.degree} · {PROFILE.year} · {PROFILE.university}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setResumeModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-slate-900 border border-slate-700 hover:border-cyan-400/50 transition-colors cursor-pointer"
              >
                <Eye className="w-4 h-4 text-cyan-400" />
                Preview Full Resume
              </button>

              <button
                type="button"
                onClick={handleDownloadResumeText}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 shadow-lg shadow-cyan-500/20 transition-all cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800/80">
              <div className="flex items-center gap-2 text-cyan-300 font-mono text-xs uppercase mb-3">
                <GraduationCap className="w-4 h-4" />
                Academic Snapshot
              </div>
              <p className="font-display font-semibold text-white">REVA University</p>
              <p className="text-sm text-slate-400 mt-1">
                B.Tech Computer Science & Engineering (2nd Year)
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800/80">
              <div className="flex items-center gap-2 text-cyan-300 font-mono text-xs uppercase mb-3">
                <Code2 className="w-4 h-4" />
                Core Technologies
              </div>
              <p className="font-display font-semibold text-white">C · Python · HTML · CSS</p>
              <p className="text-sm text-slate-400 mt-1">
                Structured programming, CLI tools & responsive web layouts
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800/80">
              <div className="flex items-center gap-2 text-cyan-300 font-mono text-xs uppercase mb-3">
                <Sparkles className="w-4 h-4" />
                Availability
              </div>
              <p className="font-display font-semibold text-white">Internships & Projects</p>
              <p className="text-sm text-slate-400 mt-1">
                Open to collaborative CSE projects, hackathons & internships
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Full Printable Resume Modal */}
      <Modal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
        title={`${PROFILE.name} — Resume`}
        subtitle={`${PROFILE.degree} · ${PROFILE.university}`}
        maxWidth="max-w-3xl"
      >
        <div className="space-y-6 text-sm text-slate-300">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
            <div>
              <p className="text-white font-semibold">{PROFILE.email}</p>
              <p className="text-slate-400 text-xs">{PROFILE.location}</p>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-cyan-400" />
              Print / Save PDF
            </button>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-cyan-400 mb-2">
              Profile Summary
            </h4>
            <p className="leading-relaxed">{PROFILE.shortBio}</p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-cyan-400 mb-2">
              Education
            </h4>
            <p className="font-semibold text-white">
              {PROFILE.degree} ({PROFILE.year}) — {PROFILE.university}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-cyan-400 mb-2">
              Technical Skills
            </h4>
            <p>
              <strong className="text-white">Programming Languages:</strong> C, Python
            </p>
            <p className="mt-1">
              <strong className="text-white">Web Technologies:</strong> HTML5, CSS3, Responsive
              Design
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-cyan-400 mb-2">
              Selected Projects
            </h4>
            <ul className="space-y-2">
              {PROJECTS.map((proj) => (
                <li key={proj.id}>
                  <span className="font-semibold text-white">{proj.title}</span>{' '}
                  <span className="text-xs font-mono text-cyan-300">
                    ({proj.techStack.join(', ')})
                  </span>
                  : {proj.summary}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Modal>
    </section>
  );
}
