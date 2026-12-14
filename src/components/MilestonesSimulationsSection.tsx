import { useState, type FC } from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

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

export const MilestonesSimulationsSection: FC = () => {
  const [simImgError, setSimImgError] = useState(false);

  return (
    <section
      id="milestones-simulations"
      className="relative z-20 w-full bg-[#0a0a0a] text-[#E8DFD8] font-sans selection:bg-[#cbb59d] selection:text-black pt-24 md:pt-32 pb-28 px-6 sm:px-12 lg:px-20 overflow-hidden"
    >
      {/* Studio Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 w-[32rem] h-[32rem] bg-[#D4AF37]/5 rounded-full blur-[170px] pointer-events-none" />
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
            04 / MILESTONES &amp; SIMULATIONS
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
              ENGINEERING VALIDATION.
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] drop-shadow-[0_8px_25px_rgba(201,158,93,0.35)]">
              RESEARCH &amp; SIMULATIONS.
            </span>
          </h2>

          <p
            className="text-xs sm:text-sm font-light text-[#A8988B] max-w-sm mt-4 md:mt-0 leading-relaxed"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Recent research conventions and SPICE-level mixed-signal circuit simulations.
          </p>
        </motion.div>

        {/* Responsive 2-Column Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto items-stretch"
        >
          {/* Card 1: AVISHKAR RESEARCH CONVENTION */}
          <motion.article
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
              {/* Category & Badge */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#D4AF37]">
                  // RESEARCH &amp; INNOVATION
                </span>
                <span className="text-[9.5px] font-mono tracking-[0.14em] uppercase px-2.5 py-1 rounded-sm border border-[#D4AF37]/40 bg-[#17130E] text-[#F7E7C4]">
                  INTERNAL ROUND SELECTED • ZONAL QUALIFIER
                </span>
              </div>

              {/* Minimalist Golden Wireframe Research / Award Emblem */}
              <div className="relative w-full h-44 mb-6 rounded-sm border border-[#8C6D4F]/30 bg-[#060504] overflow-hidden flex items-center justify-center group-hover:border-[#D4AF37]/50 transition-colors duration-500">
                {/* Subtle Engineering Grid */}
                <div
                  className="absolute inset-0 opacity-20 pointer-events-none"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(212,175,55,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(212,175,55,0.16) 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                  }}
                />
                <div className="absolute w-32 h-32 bg-[#D4AF37]/10 rounded-full blur-2xl pointer-events-none group-hover:bg-[#D4AF37]/20 transition-colors duration-500" />

                <svg
                  viewBox="0 0 180 120"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="relative z-10 w-44 h-28 drop-shadow-[0_0_14px_rgba(212,175,55,0.28)]"
                  aria-label="Golden wireframe research award emblem"
                >
                  {/* Outer Hexagonal Calibration Ring */}
                  <polygon
                    points="90,10 132,34 132,82 90,106 48,82 48,34"
                    stroke="#D4AF37"
                    strokeOpacity="0.45"
                    strokeWidth="1.2"
                  />
                  <polygon
                    points="90,18 125,38 125,78 90,98 55,78 55,38"
                    stroke="#C99E5D"
                    strokeOpacity="0.7"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  {/* Trophy / Award Core Wireframe */}
                  <path
                    d="M72 36H108V54C108 64 100 72 90 72C80 72 72 64 72 54V36Z"
                    stroke="#F7E7C4"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M72 42H61C61 52 65 58 72 59"
                    stroke="#D4AF37"
                    strokeWidth="1.3"
                  />
                  <path
                    d="M108 42H119C119 52 115 58 108 59"
                    stroke="#D4AF37"
                    strokeWidth="1.3"
                  />
                  <line x1="90" y1="72" x2="90" y2="83" stroke="#F7E7C4" strokeWidth="1.5" />
                  <path d="M77 83H103L107 89H73L77 83Z" stroke="#D4AF37" strokeWidth="1.3" />
                  {/* Solar / Star Node */}
                  <circle cx="90" cy="52" r="5" stroke="#D4AF37" strokeWidth="1.2" />
                  <circle cx="90" cy="52" r="1.5" fill="#F7E7C4" />
                  {/* Telemetry Nodes */}
                  <circle cx="48" cy="34" r="2" fill="#D4AF37" />
                  <circle cx="132" cy="34" r="2" fill="#D4AF37" />
                  <circle cx="48" cy="82" r="2" fill="#D4AF37" />
                  <circle cx="132" cy="82" r="2" fill="#D4AF37" />
                  <line x1="22" y1="58" x2="48" y2="58" stroke="#8C6D4F" strokeOpacity="0.5" strokeDasharray="2 2" />
                  <line x1="132" y1="58" x2="158" y2="58" stroke="#8C6D4F" strokeOpacity="0.5" strokeDasharray="2 2" />
                </svg>

                <span className="absolute bottom-2.5 left-3 text-[9px] font-mono tracking-[0.2em] uppercase text-[#8C6D4F]">
                  GRAMIN // SOLAR DOCTOR
                </span>
                <span className="absolute bottom-2.5 right-3 text-[9px] font-mono tracking-[0.18em] uppercase text-[#D4AF37]/80">
                  ZONAL STAGE
                </span>
              </div>

              {/* Title & Subheading */}
              <h3
                className="text-3xl sm:text-4xl font-normal tracking-tight text-white mb-2 group-hover:text-[#F7E7C4] transition-colors uppercase leading-[0.95]"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                AVISHKAR RESEARCH CONVENTION
              </h3>
              <p
                className="text-[11px] font-mono tracking-[0.14em] uppercase text-[#C99E5D] mb-4"
              >
                SELECTED IN INTERNAL SCREENING • ZONAL ROUND PARTICIPANT
              </p>

              {/* Description */}
              <p
                className="text-xs sm:text-[13.5px] font-light text-[#BDB0A4] leading-[1.8] tracking-wide mb-7"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Presented innovative embedded systems research (Gramin - Solar Doctor), qualifying through college-level screening into the University Zonal Research Convention.
              </p>
            </div>

            {/* Bottom CTAs */}
            <div className="relative z-10 flex flex-col sm:flex-row gap-3 pt-5 border-t border-[#8C6D4F]/25">
              <a
                href="https://lnkd.in/p/gCVU-c3P"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center space-x-2 px-4 py-3.5 border border-[#8C6D4F] bg-[#16120E] hover:border-[#D4AF37] hover:bg-[#D4AF37] text-[#EAD8C7] hover:text-black text-[10.5px] font-medium tracking-[0.16em] uppercase transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.1)] text-center"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                <span>COLLEGE SELECTION POST</span>
                <span className="text-xs">↗</span>
              </a>

              <a
                href="https://lnkd.in/p/grF2A_3J"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center space-x-2 px-4 py-3.5 border border-[#8C6D4F]/50 bg-[#0A0806] hover:border-[#D4AF37] hover:bg-[#1C1610] text-[#BFA895] hover:text-[#F7E7C4] text-[10.5px] font-medium tracking-[0.16em] uppercase transition-all duration-300 text-center"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                <span>ZONAL ROUND POST</span>
                <span className="text-xs">↗</span>
              </a>
            </div>
          </motion.article>

          {/* Card 2: MIXED-SIGNAL SIMULATION */}
          <motion.article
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
              {/* Category & Tech Pills */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#D4AF37]">
                  // CIRCUIT SIMULATION &amp; EDA
                </span>
                <div className="flex items-center gap-1.5">
                  {['eSim', 'KiCad', 'Ngspice'].map((tool) => (
                    <span
                      key={tool}
                      className="text-[9.5px] font-mono tracking-[0.12em] uppercase px-2 py-0.5 rounded-sm border border-[#8C6D4F]/40 bg-[#16120E] text-[#E8D7C5] group-hover:border-[#D4AF37]/50 transition-colors"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Oscilloscope / Waveform Preview Box */}
              <div className="relative w-full h-44 mb-6 rounded-sm border border-[#8C6D4F]/30 bg-[#050403] overflow-hidden flex items-center justify-center group-hover:border-[#D4AF37]/50 transition-colors duration-500">
                {!simImgError ? (
                  <img
                    src="/ngspice-sim.png"
                    alt="Ngspice transient simulation waveform"
                    onError={() => setSimImgError(true)}
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-500"
                  />
                ) : (
                  <>
                    {/* Fallback Oscilloscope Graticule & Transient Waveform */}
                    <div
                      className="absolute inset-0 opacity-25 pointer-events-none"
                      style={{
                        backgroundImage:
                          'linear-gradient(to right, rgba(212,175,55,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(212,175,55,0.2) 1px, transparent 1px)',
                        backgroundSize: '28px 22px',
                      }}
                    />
                    <svg
                      viewBox="0 0 360 140"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="relative z-10 w-full h-full px-3 py-4"
                      aria-label="Ngspice transient response waveform preview"
                    >
                      {/* Reference Voltage Axes */}
                      <line x1="24" y1="22" x2="340" y2="22" stroke="#8C6D4F" strokeOpacity="0.35" strokeDasharray="4 4" />
                      <line x1="24" y1="108" x2="340" y2="108" stroke="#8C6D4F" strokeOpacity="0.45" />
                      <line x1="24" y1="16" x2="24" y2="116" stroke="#8C6D4F" strokeOpacity="0.45" />
                      {/* Digital Input Pulse Train */}
                      <path
                        d="M24 108 H68 V24 H134 V108 H196 V24 H262 V108 H338"
                        stroke="#8C6D4F"
                        strokeOpacity="0.55"
                        strokeWidth="1.2"
                        strokeDasharray="3 3"
                      />
                      {/* RC Filtered Signal v(net__c2_pad1) */}
                      <path
                        d="M24 108 H68 C82 70, 98 30, 134 25 C150 62, 166 100, 196 106 C210 68, 226 30, 262 25 C280 65, 298 101, 338 106"
                        stroke="#D4AF37"
                        strokeWidth="2.2"
                        className="drop-shadow-[0_0_8px_rgba(212,175,55,0.65)]"
                      />
                      <circle cx="134" cy="25" r="3" fill="#F7E7C4" />
                      <circle cx="262" cy="25" r="3" fill="#F7E7C4" />
                    </svg>
                  </>
                )}

                <span className="absolute top-2.5 left-3 text-[9px] font-mono tracking-[0.18em] uppercase px-1.5 py-0.5 bg-black/70 text-[#F7E7C4] border border-[#8C6D4F]/30 rounded-sm">
                  v(net__c2_pad1) // 4.97V P-P
                </span>
                <span className="absolute bottom-2.5 right-3 text-[9px] font-mono tracking-[0.18em] uppercase px-1.5 py-0.5 bg-black/70 text-[#D4AF37] border border-[#8C6D4F]/30 rounded-sm">
                  TRANSIENT 0–50 MS
                </span>
              </div>

              {/* Title & Subheading */}
              <h3
                className="text-3xl sm:text-4xl font-normal tracking-tight text-white mb-2 group-hover:text-[#F7E7C4] transition-colors uppercase leading-[0.95]"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                MIXED-SIGNAL SIMULATION: TINKERCAD TO eSIM &amp; NGSPICE
              </h3>
              <p className="text-[11px] font-mono tracking-[0.14em] uppercase text-[#C99E5D] mb-4">
                Transient Analysis &amp; Signal Conditioning
              </p>

              {/* Description */}
              <p
                className="text-xs sm:text-[13.5px] font-light text-[#BDB0A4] leading-[1.8] tracking-wide mb-7"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Designed and simulated multi-stage RC filters (v(net__c2_pad1)) and analog-to-digital alert pulse conditioning circuits (0V–5V, 4.97V peak-to-peak). Analyzed KiCad netlists and 0–50 ms transient responses inside Ngspice.
              </p>
            </div>

            {/* Bottom CTA */}
            <div className="relative z-10 flex pt-5 border-t border-[#8C6D4F]/25">
              <a
                href="https://lnkd.in/p/g_gyjqr6"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center space-x-2 px-4 py-3.5 border border-[#8C6D4F] bg-[#16120E] hover:border-[#D4AF37] hover:bg-[#D4AF37] text-[#EAD8C7] hover:text-black text-[10.5px] font-medium tracking-[0.18em] uppercase transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.1)] text-center"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                <span>VIEW LINKEDIN POST</span>
                <span className="text-xs">↗</span>
              </a>
            </div>
          </motion.article>
        </motion.div>
      </div>
    </section>
  );
};

export default MilestonesSimulationsSection;
