import type { FC } from 'react';
import { motion } from 'framer-motion';

export const ContactSection: FC = () => {
  return (
    <footer
      id="contact"
      className="relative w-full bg-black text-[#E8DFD8] font-sans selection:bg-[#cbb59d] selection:text-black pt-16 pb-16 px-6 sm:px-12 lg:px-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Section Header */}
        <div>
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
              08 / CONTACT
            </span>
            <div className="w-16 h-[1px] bg-gradient-to-r from-[#D4AF37]/80 via-[#8C6D4F]/40 to-transparent" />
          </motion.div>

          {/* Headline + Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4"
          >
            <h2
              className="text-5xl sm:text-6xl md:text-7xl tracking-tight uppercase leading-[0.85] select-none"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#D5CBC0] to-[#605448] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
                INITIALIZE
              </span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] drop-shadow-[0_8px_25px_rgba(201,158,93,0.35)]">
                TRANSMISSION.
              </span>
            </h2>

            <p
              className="text-xs sm:text-[13px] font-light text-[#A8988B] leading-relaxed max-w-md"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Interested in collaborating on embedded systems, IoT platforms, or space-tech solutions? Reach out directly via any channel below.
            </p>
          </motion.div>
        </div>

        {/* Full-Width 2x2 Direct Communication Channels */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          {/* Email */}
          <a
            href="mailto:sulemandaudshaikh.721@gmail.com"
            className="flex items-center justify-between p-4 border border-[#8C6D4F]/30 bg-[#0E0C0A] hover:border-[#D4AF37] text-xs text-[#E8D7C5] transition-all rounded-sm group"
          >
            <div className="flex items-center space-x-3 min-w-0">
              <span className="text-[10px] font-mono text-[#D4AF37] shrink-0">EMAIL //</span>
              <span className="truncate">sulemandaudshaikh.721@gmail.com</span>
            </div>
            <span className="text-xs text-[#8C6D4F] group-hover:text-[#D4AF37] group-hover:translate-x-0.5 transition-all shrink-0 ml-3">↗</span>
          </a>

          {/* Phone */}
          <a
            href="tel:+919705875880"
            className="flex items-center justify-between p-4 border border-[#8C6D4F]/30 bg-[#0E0C0A] hover:border-[#D4AF37] text-xs text-[#E8D7C5] transition-all rounded-sm group"
          >
            <div className="flex items-center space-x-3 min-w-0">
              <span className="text-[10px] font-mono text-[#D4AF37] shrink-0">PHONE //</span>
              <span>+91 9705875880</span>
            </div>
            <span className="text-xs text-[#8C6D4F] group-hover:text-[#D4AF37] group-hover:translate-x-0.5 transition-all shrink-0 ml-3">↗</span>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/shaikhsulemandaud"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 border border-[#8C6D4F]/30 bg-[#0E0C0A] hover:border-[#D4AF37] text-xs text-[#E8D7C5] transition-all rounded-sm group"
          >
            <div className="flex items-center space-x-3 min-w-0">
              <span className="text-[10px] font-mono text-[#D4AF37] shrink-0">LINKEDIN //</span>
              <span className="truncate">shaikhsulemandaud</span>
            </div>
            <span className="text-xs text-[#8C6D4F] group-hover:text-[#D4AF37] group-hover:translate-x-0.5 transition-all shrink-0 ml-3">↗</span>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/Shaikhs786"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 border border-[#8C6D4F]/30 bg-[#0E0C0A] hover:border-[#D4AF37] text-xs text-[#E8D7C5] transition-all rounded-sm group"
          >
            <div className="flex items-center space-x-3 min-w-0">
              <span className="text-[10px] font-mono text-[#D4AF37] shrink-0">GITHUB //</span>
              <span className="truncate">Shaikhs786</span>
            </div>
            <span className="text-xs text-[#8C6D4F] group-hover:text-[#D4AF37] group-hover:translate-x-0.5 transition-all shrink-0 ml-3">↗</span>
          </a>
        </motion.div>

        {/* System Footer Line */}
        <div className="pt-16 mt-16 border-t border-[#8C6D4F]/15 flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-4">
          <span className="text-[10px] font-mono tracking-widest text-[#8C6D4F] uppercase">
            SHAIKH SULEMAN DAUD // EMBEDDED &amp; FIRMWARE PORTFOLIO
          </span>
          <span className="text-[10px] font-mono text-[#8C6D4F]">
            © SHAIKH SULEMAN DAUD. • ENGINEERED WITH PRECISION
          </span>
        </div>
      </div>
    </footer>
  );
};

export default ContactSection;
