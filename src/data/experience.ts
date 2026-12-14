export interface RouteStop {
  id: string;
  year: string;
  title: string;
  organization: string;
  description: string;
}

export const timelineData: RouteStop[] = [
  {
    id: '01',
    year: 'DEC 2026',
    title: 'EDGE-AI BIOMEDICAL PROTOTYPING & 2ND JOIREM PUBLICATION',
    organization: "STM32F103C8T6 • TINYML • MGM'S COLLEGE OF ENGINEERING, NANDED",
    description:
      'Engineered CardioEdge, an offline real-time ECG arrhythmia detector running an INT8 quantized 1D-CNN on ARM Cortex-M3 (< 25 ms latency), and published the findings in JOIREM Journal (Vol. 04, Issue 12).',
  },
  {
    id: '02',
    year: 'NOV 2026',
    title: 'AVISHKAR 2026 ZONAL RESEARCH CONVENTION',
    organization: 'SOLO PRESENTER • GRAMIN TECHNICAL & MANAGEMENT CAMPUS, NANDED',
    description:
      "Qualified through internal university screening to represent MGM's College of Engineering at the Zonal Round, solo-presenting Gramin — Solar Doctor for offline photovoltaic fault and power-loss diagnostics.",
  },
  {
    id: '03',
    year: 'SEP 2026',
    title: 'STUDENT TECHNICAL COORDINATOR — SIH 2026 & IOT INTERN',
    organization: 'SMART INDIA HACKATHON INTERNAL ROUND & CODEALPHA',
    description:
      'Led technical setup and multi-track session coordination for the SIH 2026 Internal Hackathon while delivering three end-to-end IoT and embedded telemetry milestones during the CodeAlpha virtual internship.',
  },
  {
    id: '04',
    year: 'AUG 2026',
    title: 'SPACE AXPO 2026 (MIT-WPU PUNE) & ISRO SPACE-TECH TRACKS',
    organization: 'TEAM ORBITAL GUARDIANS • BHARATIYA ANTARIKSH HACKATHON • ISRO/IIRS',
    description:
      "Presented the Orbital Watch space debris mission planner at MIT World Peace University, Pune, competed in ISRO's Bharatiya Antariksh Hackathon, and scored 100% across all 10 assessments in the ISRO/IIRS Geodata AI/ML course.",
  },
  {
    id: '05',
    year: 'APR – JUN 2026',
    title: 'CORPORATE HR SUMMIT LIVE DEMO & IETE NLPC-26',
    organization: 'INDUSTRY VALIDATION & 1ST JOIREM RESEARCH PAPER',
    description:
      'Demonstrated live patient vitals telemetry (HealthGuard) to corporate HR leaders and industry heads, presented at IETE NLPC-26 Pune, and published the Agri-Eye edge-vision paper in JOIREM.',
  },
  {
    id: '06',
    year: '2023 – 2027',
    title: 'B.TECH IN ELECTRONICS & TELECOMMUNICATION ENGINEERING',
    organization: "MGM'S COLLEGE OF ENGINEERING, NANDED",
    description:
      'Specializing in 32-bit ARM & ESP embedded firmware, TinyML edge inference, sensor interfacing, and mixed-signal circuit simulation.',
  },
];

export default timelineData;
