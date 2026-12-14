import type { FC } from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

interface Certificate {
  title: string;
  issuer: string;
  url: string;
}

const certificates: Certificate[] = [
  {
    title: 'AI/ML FOR GEODATA ANALYSIS',
    issuer: 'ISRO / IIRS OUTREACH PROGRAMME',
    url: 'https://lnkd.in/p/gqnhqXaa',
  },
  {
    title: 'BHARATIYA ANTARIKSH HACKATHON 2026',
    issuer: 'ISRO • NATIONAL SPACE HACKATHON',
    url: 'https://lnkd.in/p/g6mJCtt2',
  },
  {
    title: 'JOURNAL RESEARCH PUBLICATION CERTIFICATE (AGRI-EYE)',
    issuer: 'JOIREM • PEER-REVIEWED JOURNAL',
    url: 'https://lnkd.in/p/gu-kxpzy',
  },
  {
    title: 'INTERNET OF THINGS (IOT) VIRTUAL INTERNSHIP',
    issuer: 'CODEALPHA',
    url: 'https://lnkd.in/p/gPxdwuVY',
  },
  {
    title: 'TECHNICAL INTERNSHIP CERTIFICATION',
    issuer: 'CODEC TECHNOLOGIES',
    url: 'https://lnkd.in/p/gnWZwx-Q',
  },
  {
    title: 'DIPEX 2026 — STATE-LEVEL EXHIBITION & IDEA PRESENTATION',
    issuer: 'OPEN INNOVATION TRACK • NANDED REGION',
    url: 'https://lnkd.in/p/gnwUA-3s',
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const rowVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export const CertificationsSection: FC = () => {
  return (
    <section
      id="certifications"
      className="relative z-20 w-full bg-black text-[#E8DFD8] font-sans selection:bg-[#cbb59d] selection:text-black pt-14 pb-20 px-6 sm:px-12 lg:px-20 overflow-hidden"
    >
      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[30rem] h-[30rem] bg-[#D4AF37]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Eyebrow Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center space-x-4 mb-5"
        >
          <span
            className="text-[11px] font-medium tracking-[0.35em] uppercase text-[#D4AF37]"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            05 / VERIFIED CREDENTIALS
          </span>
          <div className="w-20 h-[1px] bg-gradient-to-r from-[#D4AF37]/80 via-[#8C6D4F]/40 to-transparent" />
        </motion.div>

        {/* Section Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10"
        >
          <h2
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight uppercase leading-[0.85] select-none"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] drop-shadow-[0_8px_25px_rgba(201,158,93,0.35)]">
              CERTIFICATIONS.
            </span>
          </h2>
        </motion.div>

        {/* Compact 2-Column Verified Credentials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-3"
        >
          {certificates.map((cert) => (
            <motion.div
              key={cert.title}
              variants={rowVariants}
              className="group relative px-5 py-4 bg-black/60 backdrop-blur-sm border border-amber-500/25 hover:border-amber-400/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 transition-all rounded-sm"
            >
              {/* Minimal Corner Brackets */}
              <div className="pointer-events-none absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-[#D4AF37]/40 group-hover:border-[#D4AF37] transition-colors" />
              <div className="pointer-events-none absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-[#D4AF37]/40 group-hover:border-[#D4AF37] transition-colors" />

              {/* Left Side: Title + Issuer */}
              <div className="min-w-0">
                <h3
                  className="text-xs sm:text-[13px] font-bold uppercase tracking-wide text-white group-hover:text-[#F7E7C4] transition-colors leading-snug"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {cert.title}
                </h3>
                <span className="block text-[10px] font-mono tracking-[0.15em] uppercase text-[#C99E5D]/85 mt-1">
                  {cert.issuer}
                </span>
              </div>

              {/* Right Side: Verify Link */}
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-amber-400 border border-amber-500/40 px-3 py-1.5 hover:bg-amber-500/10 hover:border-amber-400 whitespace-nowrap transition-colors shrink-0 self-start sm:self-center"
              >
                CHECK CERTIFICATE ↗
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CertificationsSection;
