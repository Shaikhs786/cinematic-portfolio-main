import { useState, useEffect, type FC, type MouseEvent as ReactMouseEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import watermarkImg from '../assets/watermark.png';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.2,
    },
  },
};

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const navItems = [
  { name: 'ABOUT', href: '#about' },
  { name: 'RESEARCH', href: '#publications' },
  { name: 'PROJECTS', href: '#projects' },
  { name: 'CERTIFICATES', href: '#certifications' },
  { name: 'SKILLS', href: '#skills' },
  { name: 'CONTACT', href: '#contact' },
];

export const HeroSection: FC = () => {
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (e: ReactMouseEvent<HTMLAnchorElement>, href: string) => {
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative w-screen min-h-screen md:h-screen overflow-x-hidden md:overflow-hidden bg-black text-[#E8DFD8] font-sans selection:bg-[#cbb59d] selection:text-black cursor-none">
      {/* ================= 1. MINIMAL CUSTOM CURSOR ================= */}
      {cursorPos.x >= 0 && (
        <motion.div
          className="fixed top-0 left-0 pointer-events-none z-50 rounded-full border border-[#D4AF37]/40 flex items-center justify-center backdrop-blur-[1px]"
          animate={{
            x: cursorPos.x - (isHovered ? 24 : 5),
            y: cursorPos.y - (isHovered ? 24 : 5),
            width: isHovered ? 48 : 10,
            height: isHovered ? 48 : 10,
            backgroundColor: isHovered ? 'rgba(212, 175, 55, 0.1)' : 'rgba(235, 215, 195, 0.95)',
          }}
          transition={{ type: 'spring', damping: 30, stiffness: 350, mass: 0.5 }}
        />
      )}

      {/* ================= 2. FIXED HERO IMAGE LAYER WITH GOLDEN AURA (DESKTOP) ================= */}
      <div className="hidden md:flex fixed inset-0 z-0 overflow-hidden pointer-events-none bg-black flex items-center justify-end pr-4 sm:pr-8 md:pr-16 lg:pr-28 xl:pr-36">
        {/* Golden Spotlight Backdrop Effects behind Silhouette */}
        <div className="absolute right-12 md:right-32 lg:right-48 top-1/2 -translate-y-1/2 w-[34rem] h-[34rem] bg-[#D4AF37]/25 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute right-24 md:right-48 lg:right-64 top-1/3 w-[24rem] h-[24rem] bg-[#8C6D4F]/30 rounded-full blur-[120px] pointer-events-none" />

        {/* Hero Image */}
        <div className="relative flex items-center justify-center max-h-screen pt-12 pb-6">
          <img
            src="/hero.png"
            alt="Shaikh Suleman Daud"
            className="h-[88vh] max-h-[820px] w-auto max-w-[48vw] lg:max-w-[44vw] object-contain filter brightness-95 contrast-105 select-none"
          />
        </div>

        {/* Seamless Soft Left Edge Blend */}
        <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-black via-black/85 to-transparent pointer-events-none" />
        {/* Soft Bottom Edge Blend */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />

        {/* ================= 3. ANIMATED WATERMARK EMBLEM ================= */}
        <div className="absolute bottom-6 right-6 lg:bottom-10 lg:right-12 pointer-events-none flex items-center justify-center z-10">
          <div className="relative flex items-center justify-center">
            <div className="absolute w-36 h-36 bg-black/85 rounded-full blur-xl" />

            <motion.div
              animate={{
                y: [-3, 3, -3],
                scale: [1, 1.03, 1],
              }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative flex items-center justify-center"
            >
              <img
                src={watermarkImg}
                alt="Insignia"
                className="w-28 h-28 lg:w-32 lg:h-32 object-contain drop-shadow-[0_0_15px_rgba(212,175,55,0.25)]"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* ================= 4. CONTENT LAYER ================= */}
      <div className="relative z-10 flex flex-col justify-between h-full w-full px-6 sm:px-12 lg:px-16 pt-6 pb-8 pointer-events-none">
        
        {/* Navigation Bar */}
        <header className="relative z-40 flex items-center justify-between gap-4 w-full pointer-events-auto">
          <a
            href="#"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="whitespace-nowrap shrink-0 text-[11px] sm:text-xs xl:text-sm font-semibold tracking-[0.2em] sm:tracking-[0.26em] uppercase text-[#EAD8C7] hover:opacity-75 transition-opacity"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            SHAIKH SULEMAN DAUD<span className="text-[#D4AF37]">.</span>
          </a>

          {/* Desktop Center Navigation Links */}
          <nav
            className="hidden lg:flex items-center justify-center gap-4 lg:gap-6 text-[11px] tracking-[0.18em] font-light uppercase text-[#C4B5A5] whitespace-nowrap"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
            aria-label="Primary navigation"
          >
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="relative group py-1 transition-colors duration-300 hover:text-[#FFF5EB] whitespace-nowrap"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#D4AF37]/60 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Right Actions: CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="group hidden sm:inline-flex items-center space-x-2 text-[11px] tracking-[0.2em] font-light uppercase py-2 px-4 border border-[#8C6D4F]/50 hover:border-[#D4AF37] text-[#EAD8C7] transition-all duration-300 backdrop-blur-sm whitespace-nowrap"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              <span>LET&apos;S TALK</span>
              <span className="transform transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-xs">
                ↗
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 border border-[#8C6D4F]/50 hover:border-[#D4AF37] bg-black/60 backdrop-blur-sm text-[#EAD8C7] transition-colors cursor-pointer"
            >
              <span className="text-xs font-mono leading-none">
                {mobileMenuOpen ? '✕' : '☰'}
              </span>
            </button>
          </div>

          {/* Mobile / Tablet Navigation Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.nav
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="lg:hidden absolute top-full left-0 right-0 mt-3 p-4 rounded-sm border border-[#D4AF37]/40 bg-[#0E0C0A]/95 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.95)] flex flex-col gap-1"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
                aria-label="Mobile navigation"
              >
                {navItems.map((item) => (
                  <a
                    key={`mobile-${item.name}`}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="flex items-center justify-between px-3 py-2.5 text-[11px] tracking-[0.2em] uppercase text-[#C4B5A5] hover:text-[#F7E7C4] hover:bg-[#17130E] border-b border-[#8C6D4F]/15 last:border-b-0 transition-colors"
                  >
                    <span>{item.name}</span>
                    <span className="text-[10px] font-mono text-[#D4AF37]">↗</span>
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, '#contact')}
                  className="sm:hidden mt-2 flex items-center justify-center space-x-2 py-2.5 px-4 border border-[#8C6D4F]/60 hover:border-[#D4AF37] bg-[#16120E] text-[#EAD8C7] text-[11px] tracking-[0.2em] uppercase transition-colors"
                >
                  <span>LET&apos;S TALK</span>
                  <span className="text-xs">↗</span>
                </a>
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        {/* Main Hero Row */}
        <div className="relative flex flex-col md:flex-row items-center justify-between w-full pt-4 pb-2 my-auto">
          
          {/* LEFT: Balanced Headline & Actions */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-sm sm:max-w-md md:max-w-lg lg:max-w-[37rem] xl:max-w-[40rem] pointer-events-auto z-20"
          >
            {/* Primary Badge */}
            <motion.div variants={fadeUpVariants} className="mb-3">
              <span className="inline-block px-3 py-1 text-[9.5px] sm:text-[10px] font-mono tracking-[0.25em] uppercase border border-[#D4AF37]/40 bg-[#14100D]/80 text-[#D4AF37] rounded-sm shadow-[0_0_15px_rgba(212,175,55,0.15)]">
                EMBEDDED SYSTEMS, IOT &amp; SPACE-TECH INNOVATOR
              </span>
            </motion.div>

            {/* Massive Condensed Headline */}
            <motion.div variants={fadeUpVariants} className="relative mb-3.5 select-none">
              <h1
                className="text-5xl sm:text-7xl md:text-8xl lg:text-[6.8rem] xl:text-[7.4rem] tracking-tight uppercase leading-[0.85]"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {/* Line 1 */}
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#D5CBC0] to-[#605448] drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]">
                  HARDWARE,
                </span>

                {/* Line 2 */}
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] drop-shadow-[0_8px_25px_rgba(201,158,93,0.35)]">
                  FIRMWARE &amp;
                </span>

                {/* Line 3 */}
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#DFBE8A] via-[#9B7640] to-[#342410] drop-shadow-[0_10px_30px_rgba(155,118,64,0.4)]">
                  SPACE INNOVATION.
                </span>
              </h1>
            </motion.div>

            {/* Subtitle Technologies */}
            <motion.div variants={fadeUpVariants} className="mb-4">
              <p
                className="text-[10px] sm:text-[11px] md:text-xs font-normal tracking-[0.28em] uppercase text-[#C4B29E]"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                EMBEDDED SYSTEMS <span className="text-[#8C6D4F] mx-1">•</span> IOT NETWORKS <span className="text-[#8C6D4F] mx-1">•</span> CIRCUIT DEBUGGING <span className="text-[#8C6D4F] mx-1">•</span> SPACE-TECH
              </p>
            </motion.div>

            {/* 3-Line Description */}
            <motion.div
              variants={fadeUpVariants}
              className="text-xs sm:text-sm md:text-[13.5px] font-light text-[#A8988B] leading-[1.8] tracking-wide max-w-lg mb-6 space-y-1"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              <p>
                Final-Year Electronics &amp; Telecommunication Engineering student passionate about embedded architectures, IoT networks, circuit debugging, and space-tech exploration.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeUpVariants}
              className="flex flex-row items-center gap-4 sm:gap-6"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {/* Explore Projects CTA */}
              <motion.a
                href="#projects"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                whileHover={{ scale: 1.02 }}
                className="relative inline-flex items-center space-x-3 px-6 sm:px-7 py-3.5 border border-[#8C6D4F] bg-[#120F0C]/80 hover:border-[#D4AF37] text-[#EAD8C7] hover:text-[#FFF5EB] text-[11px] font-medium tracking-[0.24em] uppercase transition-all duration-300 shadow-[0_0_25px_rgba(212,175,55,0.18)]"
              >
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#E8D7C5]/40 to-transparent pointer-events-none" />
                <span>EXPLORE PROJECTS</span>
                <span className="transform transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-xs">
                  ↗
                </span>
              </motion.a>

              {/* Download Resume Button */}
              <motion.a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                whileHover={{ scale: 1.02 }}
                className="relative inline-flex items-center space-x-2 px-6 sm:px-7 py-3.5 border border-[#8C6D4F]/40 hover:border-[#8C6D4F] text-[#BFA895] hover:text-[#EAD8C7] text-[11px] font-medium tracking-[0.24em] uppercase transition-all duration-300"
              >
                <span>DOWNLOAD RESUME</span>
                <span className="transform transition-transform duration-300 group-hover:translate-y-0.5 text-xs">
                  ↓
                </span>
              </motion.a>
            </motion.div>

            {/* Mobile Hero Image Container (Stacked Below Headline & CTAs on < md screens) */}
            <motion.div
              variants={fadeUpVariants}
              className="flex md:hidden flex-col items-center justify-center w-full mt-8 mb-2 pointer-events-auto relative z-20"
            >
              <div className="relative flex items-center justify-center w-full max-w-[280px] sm:max-w-[340px] aspect-[4/5] overflow-hidden rounded-xl border border-[#8C6D4F]/40 bg-[#0E0C0A] shadow-[0_15px_40px_rgba(0,0,0,0.9)]">
                <div className="absolute inset-0 bg-radial from-[#D4AF37]/25 to-transparent blur-xl pointer-events-none" />
                <img
                  src="/hero.png"
                  alt="Shaikh Suleman Daud"
                  className="w-full h-full object-contain filter brightness-95 contrast-105"
                />
              </div>
            </motion.div>

          </motion.div>
        </div>

        {/* ================= RIGHT TOP: FLOATING CYBER GLASS QUOTE & SIGNATURE BADGE ================= */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="hidden lg:flex flex-col items-start absolute top-20 right-8 lg:right-12 xl:right-16 z-30 select-none bg-black/60 backdrop-blur-md border border-[#D4AF37]/30 p-4 sm:p-5 rounded-xl shadow-[0_10px_35px_rgba(0,0,0,0.9)] pointer-events-auto transition-colors duration-300 hover:border-[#D4AF37]/60"
        >
          {/* Quote Mark */}
          <span className="text-xl text-[#D4AF37] leading-none font-serif mb-1">
            “
          </span>

          {/* Two-Line Statement */}
          <div 
            className="text-[10px] font-semibold tracking-[0.24em] uppercase text-[#F7E7C4] space-y-1 mb-2.5"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            <p>HARDWARE IS MY CRAFT.</p>
            <p>INNOVATION IS MY GOAL.</p>
          </div>

          {/* Gold Accent Line */}
          <div className="w-full h-[1px] bg-gradient-to-r from-[#D4AF37] via-[#E8D7C5]/70 to-transparent shadow-[0_0_8px_rgba(212,175,55,0.4)] mb-2" />

          {/* Fine Monoline Calligraphy Signature */}
          <div 
            className="text-[2.2rem] text-[#D8AB64] font-normal leading-none -ml-0.5 drop-shadow-[0_0_10px_rgba(212,175,55,0.3)]"
            style={{ 
              fontFamily: "'Herr Von Muellerhoff', 'Allura', cursive",
              letterSpacing: '0.04em',
            }}
          >
            Suleman
          </div>
        </motion.div>

        {/* Bottom Spacer */}
        <div className="h-2" />
      </div>
    </section>
  );
};

export default HeroSection;