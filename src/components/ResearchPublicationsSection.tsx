import type { FC } from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

interface Publication {
  id: string;
  category: string;
  journalBadge: string;
  title: string;
  description: string;
  tech: string[];
  pdfUrl: string;
}

const publications: Publication[] = [
  {
    id: 'paper-01',
    category: '// BIOMEDICAL EMBEDDED SYSTEMS • TINYML',
    journalBadge: 'JOIREM • VOL. 04, ISSUE 12 (DEC 2026)',
    title:
      'OFFLINE REAL-TIME ECG ARRHYTHMIA DETECTION ON STM32 MICROCONTROLLER USING QUANTIZED 1D-CNN',
    description:
      'Presents a standalone, offline cardiac arrhythmia classification architecture running an INT8 quantized 1D-CNN (~11.78 KB) on an ARM Cortex-M3 (STM32F103C8T6) with AD8232 analog front-end, achieving 96.40% accuracy and < 25 ms on-chip inference latency.',
    tech: ['STM32F103', 'INT8 1D-CNN', 'AD8232 ECG', 'MIT-BIH Dataset'],
    pdfUrl:
      'https://joirem.com/wp-content/uploads/journal/published_paper/volume-04/issue-12/J_z3yU8Kvw.pdf',
  },
  {
    id: 'paper-02',
    category: '// EDGE VISION & SMART AGRICULTURE',
    journalBadge: 'JOIREM • VOL. 04, ISSUE 01 (2026)',
    title:
      'AGRI-EYE: IOT-ENABLED WILD ANIMAL INTRUSION DETECTION & REAL-TIME FARM ALERT SYSTEM',
    description:
      'Details an edge-deployed agricultural perimeter defense prototype utilizing ESP32-CAM and PIR motion sensing to capture real-time visual evidence of wildlife intrusion and dispatch instant Telegram alerts alongside local acoustic-visual deterrents.',
    tech: ['ESP32-CAM', 'PIR Motion Sensing', 'Telegram Bot API', 'Agri-Tech'],
    pdfUrl:
      'https://joirem.com/wp-content/uploads/journal/published_paper/volume-04/issue-1/J_XPj6bIJ3.pdf',
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 28, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export const ResearchPublicationsSection: FC = () => {
  return (
    <section
      id="publications"
      className="relative z-10 w-full bg-black text-[#E8DFD8] font-sans selection:bg-[#cbb59d] selection:text-black pt-16 pb-20 px-6 sm:px-12 lg:px-20 overflow-hidden"
    >
      {/* Studio Ambient Glows */}
      <div className="absolute top-1/3 left-1/4 w-[32rem] h-[32rem] bg-[#D4AF37]/5 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[28rem] h-[28rem] bg-[#8C6D4F]/5 rounded-full blur-[160px] pointer-events-none" />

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
            02 / RESEARCH PUBLICATIONS
          </span>
          <div className="w-20 h-[1px] bg-gradient-to-r from-[#D4AF37]/80 via-[#8C6D4F]/40 to-transparent" />
        </motion.div>

        {/* Section Headline */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-14"
        >
          <h2
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight uppercase leading-[0.85] select-none"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#D5CBC0] to-[#605448] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
              PEER-REVIEWED RESEARCH &amp;
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] drop-shadow-[0_8px_25px_rgba(201,158,93,0.35)]">
              JOURNAL PUBLICATIONS.
            </span>
          </h2>

          <p
            className="text-xs sm:text-sm font-light text-[#A8988B] max-w-sm mt-4 md:mt-0 leading-relaxed"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Published biomedical edge-AI and smart agricultural hardware research papers.
          </p>
        </motion.div>

        {/* Responsive 2-Column Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch"
        >
          {publications.map((paper) => (
            <motion.article
              key={paper.id}
              variants={cardVariants}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
              className="relative h-full flex flex-col justify-between rounded-2xl border border-[#8C6D4F]/50 bg-[#0E0C0A] p-7 sm:p-9 shadow-[0_25px_70px_rgba(0,0,0,0.98)] group overflow-hidden transition-all duration-500 hover:border-[#D4AF37] hover:shadow-[0_16px_45px_rgba(212,175,55,0.16)]"
            >
              {/* Top Gold Border Light Flare */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/80 to-transparent" />

              {/* Corner Minimal L-Brackets */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors duration-300" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors duration-300" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors duration-300" />

              {/* Top Content */}
              <div className="relative z-10 flex flex-col">
                {/* Category & Journal Badge */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                  <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-[#D4AF37]">
                    {paper.category}
                  </span>
                  <span className="text-[9.5px] font-mono tracking-[0.14em] uppercase px-2.5 py-1 rounded-sm border border-[#D4AF37]/40 bg-[#17130E] text-[#F7E7C4]">
                    {paper.journalBadge}
                  </span>
                </div>

                {/* Paper Title */}
                <h3
                  className="text-2xl sm:text-3xl font-normal tracking-tight text-white mb-4 group-hover:text-[#F7E7C4] transition-colors uppercase leading-[1.05]"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {paper.title}
                </h3>

                {/* Description */}
                <p
                  className="text-xs sm:text-[13.5px] font-light text-[#BDB0A4] leading-[1.8] tracking-wide mb-6"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {paper.description}
                </p>
              </div>

              {/* Bottom Tech Pills + PDF CTA */}
              <div className="relative z-10 flex flex-col gap-5 pt-5 border-t border-[#8C6D4F]/25">
                <div className="flex flex-wrap gap-2">
                  {paper.tech.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-[10px] font-medium tracking-[0.15em] uppercase rounded-sm border border-[#8C6D4F]/40 bg-[#16120E] text-[#E8D7C5] group-hover:border-[#D4AF37]/50 transition-all duration-300"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={paper.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center space-x-2 px-4 py-3.5 border border-[#8C6D4F] bg-[#16120E] hover:border-[#D4AF37] hover:bg-[#D4AF37] text-[#EAD8C7] hover:text-black text-[10.5px] font-medium tracking-[0.18em] uppercase transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.1)] text-center"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  <span>READ PUBLISHED PAPER (PDF)</span>
                  <span className="text-xs">↗</span>
                </a>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ResearchPublicationsSection;
