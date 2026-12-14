import { useState, useEffect, useRef, type FC } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projectsData, type Project } from '../data/projects';

export const ProjectsSection: FC = () => {
  const [activeProjectIndex, setActiveProjectIndex] = useState<number>(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const displayStageRef = useRef<HTMLDivElement | null>(null);

  const activeProject = projectsData[activeProjectIndex] ?? projectsData[0];

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const handleSelectProject = (index: number) => {
    setActiveProjectIndex(index);
    requestAnimationFrame(() => {
      displayStageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleStepProject = (delta: number) => {
    setActiveProjectIndex((prev) => (prev + delta + projectsData.length) % projectsData.length);
  };

  return (
    <section
      id="projects"
      className="relative z-10 w-full bg-black text-[#E8DFD8] font-sans selection:bg-[#cbb59d] selection:text-black pt-20 pb-20 md:pb-28 px-6 sm:px-12 lg:px-20 overflow-hidden"
    >
      {/* Scroll anchor alias for legacy links */}
      <div id="work" className="absolute top-0 left-0" />

      {/* Studio Ambient Glows */}
      <div className="absolute top-1/4 left-1/3 w-[36rem] h-[36rem] bg-[#D4AF37]/5 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-[#8C6D4F]/5 rounded-full blur-[170px] pointer-events-none" />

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
            03 / FEATURED PROJECTS
          </span>
          <div className="w-20 h-[1px] bg-gradient-to-r from-[#D4AF37]/80 via-[#8C6D4F]/40 to-transparent" />
        </motion.div>

        {/* Section Headline */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12"
        >
          <h2
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight uppercase leading-[0.85] select-none"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#D5CBC0] to-[#605448] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
              FEATURED WORKS.
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] drop-shadow-[0_8px_25px_rgba(201,158,93,0.35)]">
              HARDWARE &amp; FIRMWARE.
            </span>
          </h2>

          <p
            className="text-xs sm:text-sm font-light text-[#A8988B] max-w-sm mt-4 md:mt-0 leading-relaxed"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Select any system from the index below to inspect its architecture. Each project was engineered to solve real-world embedded, IoT, and space technology challenges.
          </p>
        </motion.div>

        {/* Top Project Selector Grid */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
              </span>
              <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#C99E5D]">
                // INTERACTIVE SYSTEM DIRECTORY — CLICK ANY CARD TO INSPECT
              </span>
            </div>
            <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-[#A8988B]">
              {projectsData.length} SYSTEMS
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
            {projectsData.map((project, index) => {
              const isActive = index === activeProjectIndex;

              return (
                <button
                  key={`index-${project.number}`}
                  type="button"
                  onClick={() => handleSelectProject(index)}
                  aria-pressed={isActive}
                  className={`group relative flex flex-col justify-between text-left p-4 rounded-sm border backdrop-blur-sm hover:-translate-y-0.5 transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'border-amber-400 bg-amber-500/10 shadow-[0_0_20px_rgba(245,158,11,0.15)]'
                      : 'border-amber-500/20 hover:border-amber-400/60 bg-black/60'
                  }`}
                >
                  {/* Top Row: Index & Indicator */}
                  <div className="flex items-center justify-between w-full mb-2">
                    <span
                      className={`text-xs font-mono font-bold transition-colors ${
                        isActive ? 'text-amber-300' : 'text-[#D4AF37]'
                      }`}
                    >
                      {project.number}
                    </span>
                    <span
                      className={`text-xs font-mono transition-all duration-200 ${
                        isActive
                          ? 'text-amber-300 translate-x-0.5 translate-y-0.5'
                          : 'text-amber-500/70 group-hover:text-amber-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5'
                      }`}
                    >
                      ↘
                    </span>
                  </div>

                  {/* Project Title (Max 2 lines) */}
                  <h3
                    className={`text-sm font-bold uppercase tracking-wide transition-colors line-clamp-2 leading-snug mb-3 ${
                      isActive ? 'text-[#F7E7C4]' : 'text-white group-hover:text-[#F7E7C4]'
                    }`}
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {project.title}
                  </h3>

                  {/* Bottom Row: Short Domain Tag & Status / Action Cue */}
                  <div className="flex items-center justify-between gap-2 w-full mt-auto pt-1">
                    <span
                      className={`text-[10px] font-mono tracking-[0.16em] uppercase truncate transition-colors ${
                        isActive
                          ? 'text-amber-300/90'
                          : 'text-[#A8988B] group-hover:text-[#C99E5D]'
                      }`}
                    >
                      {project.shortTag || project.category}
                    </span>

                    {isActive ? (
                      <span className="text-amber-400 font-mono text-[10px] tracking-wider uppercase shrink-0 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]">
                        ● VIEWING
                      </span>
                    ) : (
                      <span className="text-amber-500/70 group-hover:text-amber-300 font-mono text-[10px] tracking-wider uppercase transition-colors shrink-0">
                        INSPECT ↘
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Single Active Project Display Stage */}
        <div ref={displayStageRef} id={`project-${activeProject.number}`} className="scroll-mt-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.number}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full rounded-2xl border border-[#8C6D4F]/50 bg-[#0E0C0A] p-8 sm:p-12 shadow-[0_25px_70px_rgba(0,0,0,0.98)] group overflow-hidden transition-colors duration-500 hover:border-[#D4AF37]"
            >
              {/* Top Gold Border Light Flare */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/80 to-transparent" />

              {/* Corner Minimal L-Brackets */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />

              {/* Big Background Watermark Number */}
              <span
                className="absolute -bottom-6 -right-3 text-8xl sm:text-9xl font-bold text-[#EAD8C7]/5 select-none pointer-events-none leading-none"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {activeProject.number}
              </span>

              {/* Content Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
                
                {/* Left Column (7 Cols) */}
                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div className="flex items-center space-x-3">
                        <span className="text-xs font-mono font-bold text-[#D4AF37]">
                          {activeProject.number} //
                        </span>
                        <span className="text-[10.5px] font-mono tracking-[0.25em] uppercase text-[#A8988B]">
                          {activeProject.category}
                        </span>
                      </div>
                      {activeProject.timeline && (
                        <span className="text-[9.5px] font-mono tracking-[0.2em] uppercase px-2.5 py-0.5 rounded-sm border border-[#D4AF37]/40 bg-[#17130E] text-[#F7E7C4]">
                          {activeProject.timeline}
                        </span>
                      )}
                    </div>

                    <h3
                      className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white mb-4 group-hover:text-[#F7E7C4] transition-colors uppercase leading-[0.9]"
                      style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                    >
                      {activeProject.title}
                    </h3>

                    <p
                      className={`text-xs sm:text-sm md:text-[14px] font-light text-[#BDB0A4] leading-[1.85] tracking-wide max-w-2xl ${
                        activeProject.keyMetricsStrip ? 'mb-5' : 'mb-8'
                      }`}
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      {activeProject.description}
                    </p>

                    {/* Key Metrics Strip (Compact Pill Badges) */}
                    {activeProject.keyMetricsStrip && activeProject.keyMetricsStrip.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-6">
                        {activeProject.keyMetricsStrip.map((item) => (
                          <span
                            key={item}
                            className="px-2.5 py-1 text-[10px] font-mono tracking-[0.14em] uppercase rounded-sm border border-[#D4AF37]/45 bg-[#17130E] text-[#F7E7C4]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-2 pt-6 border-t border-[#8C6D4F]/25">
                    {activeProject.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 text-[10px] font-medium tracking-[0.16em] uppercase rounded-sm border border-[#8C6D4F]/40 bg-[#16120E] text-[#E8D7C5] group-hover:border-[#D4AF37]/50 transition-all duration-300"
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Column (5 Cols) */}
                <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6 lg:pl-6 lg:border-l lg:border-[#8C6D4F]/25">
                  <div className="space-y-3">
                    <span className="text-[9.5px] font-mono tracking-[0.25em] uppercase text-[#8C6D4F] block mb-2">
                      // HARDWARE &amp; SYSTEM METRICS
                    </span>
                    {activeProject.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="p-3.5 rounded-sm border border-[#8C6D4F]/25 bg-[#050403] flex items-center justify-between gap-3"
                      >
                        <span className="text-[10px] font-mono text-[#A8988B]">
                          {m.label}
                        </span>
                        <span className="text-[11px] font-mono font-medium text-[#F7E7C4] text-right">
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-2">
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-w-[150px] inline-flex items-center justify-center space-x-2 px-4 py-3.5 border border-[#8C6D4F] bg-[#16120E] hover:border-[#D4AF37] hover:bg-[#D4AF37] text-[#EAD8C7] hover:text-black text-[11px] font-medium tracking-[0.2em] uppercase transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.1)] text-center"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      <span>{activeProject.githubLabel || 'GITHUB REPO'}</span>
                      <span className="text-xs">↗</span>
                    </a>

                    {activeProject.caseStudy ? (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(activeProject)}
                        className="flex-1 min-w-[150px] inline-flex items-center justify-center space-x-2 px-4 py-3.5 border border-[#8C6D4F]/50 bg-[#0A0806] hover:border-[#D4AF37] hover:bg-[#1C1610] text-[#BFA895] hover:text-[#F7E7C4] text-[11px] font-medium tracking-[0.2em] uppercase transition-all duration-300 cursor-pointer text-center"
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      >
                        <span>{activeProject.linkedinLabel || 'VIEW ARCHITECTURE'}</span>
                        <span className="text-xs">↗</span>
                      </button>
                    ) : (
                      <a
                        href={activeProject.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-w-[150px] inline-flex items-center justify-center space-x-2 px-4 py-3.5 border border-[#8C6D4F]/50 bg-[#0A0806] hover:border-[#D4AF37] hover:bg-[#1C1610] text-[#BFA895] hover:text-[#F7E7C4] text-[11px] font-medium tracking-[0.2em] uppercase transition-all duration-300 text-center"
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      >
                        <span>{activeProject.linkedinLabel || 'LINKEDIN POST'}</span>
                        <span className="text-xs">↗</span>
                      </a>
                    )}

                    {activeProject.paperUrl && (
                      <a
                        href={activeProject.paperUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center space-x-2 px-4 py-3 border border-[#D4AF37]/60 bg-[#17130E] hover:border-[#D4AF37] hover:bg-[#D4AF37] text-[#F7E7C4] hover:text-black text-[11px] font-medium tracking-[0.2em] uppercase transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.12)] text-center"
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      >
                        <span>{activeProject.paperLabel || 'PUBLISHED PAPER'}</span>
                        <span className="text-xs">↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Sequential Console Navigation Bar */}
              <div className="relative z-10 mt-8 pt-6 border-t border-[#8C6D4F]/25 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => handleStepProject(-1)}
                  className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-sm border border-[#8C6D4F]/40 bg-[#0A0806] hover:border-[#D4AF37] hover:bg-[#16120E] text-[#BFA895] hover:text-[#F7E7C4] text-[10.5px] font-mono tracking-[0.18em] uppercase transition-all duration-300 cursor-pointer"
                >
                  <span>← PREV SYSTEM</span>
                </button>

                <span className="text-xs font-mono tracking-[0.25em] text-[#D4AF37]">
                  {String(activeProjectIndex + 1).padStart(2, '0')} / {String(projectsData.length).padStart(2, '0')}
                </span>

                <button
                  type="button"
                  onClick={() => handleStepProject(1)}
                  className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-sm border border-[#8C6D4F]/40 bg-[#0A0806] hover:border-[#D4AF37] hover:bg-[#16120E] text-[#BFA895] hover:text-[#F7E7C4] text-[10.5px] font-mono tracking-[0.18em] uppercase transition-all duration-300 cursor-pointer"
                >
                  <span>NEXT SYSTEM →</span>
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>

      {/* Case Study Architecture Modal */}
      <AnimatePresence>
        {selectedProject?.caseStudy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-2xl border border-[#D4AF37]/60 bg-[#0E0C0A] p-6 sm:p-10 shadow-[0_25px_90px_rgba(212,175,55,0.18)]"
            >
              {/* Top Gold Border Light Flare */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

              {/* Corner Minimal L-Brackets */}
              <div className="pointer-events-none absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#D4AF37]" />
              <div className="pointer-events-none absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#D4AF37]" />
              <div className="pointer-events-none absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#D4AF37]" />
              <div className="pointer-events-none absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#D4AF37]" />

              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#8C6D4F]/30">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="text-xs font-mono font-bold text-[#D4AF37]">
                      {selectedProject.number} // CASE STUDY
                    </span>
                    <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#A8988B]">
                      {selectedProject.category}
                    </span>
                    {selectedProject.timeline && (
                      <span className="text-[9.5px] font-mono tracking-[0.18em] uppercase px-2 py-0.5 rounded-sm border border-[#D4AF37]/40 bg-[#17130E] text-[#F7E7C4]">
                        {selectedProject.timeline}
                      </span>
                    )}
                  </div>
                  <h3
                    id="case-study-modal-title"
                    className="text-3xl sm:text-5xl font-normal tracking-tight text-white uppercase leading-[0.95]"
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                  >
                    {selectedProject.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="shrink-0 px-3 py-1.5 rounded-sm border border-[#8C6D4F]/60 bg-[#16120E] hover:border-[#D4AF37] hover:bg-[#D4AF37] text-[#EAD8C7] hover:text-black text-[10px] font-mono tracking-[0.2em] uppercase transition-colors cursor-pointer"
                >
                  ESC // CLOSE ✕
                </button>
              </div>

              {/* Overview */}
              <div className="mt-6">
                <span className="block text-[10px] font-mono tracking-[0.25em] uppercase text-[#D4AF37] mb-2">
                  // SYSTEM OVERVIEW
                </span>
                <p
                  className="text-xs sm:text-sm font-light text-[#D5CBC0] leading-[1.85]"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {selectedProject.caseStudy.overview}
                </p>
              </div>

              {/* Key Engineering & Architecture */}
              <div className="mt-8">
                <span className="block text-[10px] font-mono tracking-[0.25em] uppercase text-[#D4AF37] mb-4">
                  // KEY ENGINEERING &amp; ARCHITECTURE
                </span>
                <div className="space-y-3">
                  {selectedProject.caseStudy.architecture.map((item, idx) => (
                    <div
                      key={item.title}
                      className="p-4 rounded-sm border border-[#8C6D4F]/30 bg-[#050403]"
                    >
                      <div className="flex items-baseline gap-2.5 mb-1.5">
                        <span className="text-[11px] font-mono font-bold text-[#D4AF37]">
                          0{idx + 1}.
                        </span>
                        <h4
                          className="text-xs sm:text-[13px] font-semibold tracking-[0.06em] uppercase text-[#F7E7C4]"
                          style={{ fontFamily: "'Montserrat', sans-serif" }}
                        >
                          {item.title}
                        </h4>
                      </div>
                      <p
                        className="text-xs sm:text-[13px] font-light text-[#BDB0A4] leading-[1.75] pl-6"
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      >
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Results & Metrics */}
              <div className="mt-8">
                <span className="block text-[10px] font-mono tracking-[0.25em] uppercase text-[#D4AF37] mb-4">
                  // KEY RESULTS &amp; METRICS
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {selectedProject.caseStudy.results.map((res) => (
                    <div
                      key={res.label}
                      className="p-4 rounded-sm border border-[#D4AF37]/30 bg-[#120F0C]"
                    >
                      <span className="block text-[10px] font-mono tracking-[0.18em] uppercase text-[#C99E5D] mb-1.5">
                        {res.label}
                      </span>
                      <p
                        className="text-xs font-light text-[#E8DFD8] leading-relaxed"
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      >
                        {res.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack & Modal Footer Actions */}
              <div className="mt-8 pt-6 border-t border-[#8C6D4F]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-[9.5px] font-medium tracking-[0.14em] uppercase rounded-sm border border-[#8C6D4F]/40 bg-[#16120E] text-[#E8D7C5]"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  {selectedProject.paperUrl && (
                    <a
                      href={selectedProject.paperUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center space-x-2 px-5 py-3 border border-[#D4AF37]/60 bg-[#17130E] hover:border-[#D4AF37] hover:bg-[#D4AF37] text-[#F7E7C4] hover:text-black text-[11px] font-medium tracking-[0.2em] uppercase transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.12)]"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      <span>{selectedProject.paperLabel || 'PUBLISHED PAPER'}</span>
                      <span className="text-xs">↗</span>
                    </a>
                  )}
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center space-x-2 px-5 py-3 border border-[#8C6D4F] bg-[#16120E] hover:border-[#D4AF37] hover:bg-[#D4AF37] text-[#EAD8C7] hover:text-black text-[11px] font-medium tracking-[0.2em] uppercase transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.12)]"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    <span>{selectedProject.githubLabel || 'EXPLORE REPO'}</span>
                    <span className="text-xs">↗</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;
