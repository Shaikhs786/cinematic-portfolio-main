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
    year: '2023 - 2027',
    title: 'B.TECH IN ELECTRONICS & TELECOMMUNICATION',
    organization: "MGM'S COLLEGE OF ENGINEERING, NANDED",
    description:
      'Final-year student specializing in embedded firmware, multi-sensor telemetry networks, edge sensing, and circuit design & debugging.',
  },
  {
    id: '02',
    year: 'INDUSTRY DEMO & CORPORATE SHOWCASE',
    title: 'CORPORATE HR SUMMIT PROTOTYPE DEMONSTRATION',
    organization: 'EXHIBITED TO CORPORATE HR & INDUSTRY HEADS',
    description:
      'Demonstrated live telemetry hardware of the IoT Health Monitoring System (HealthGuard) directly to corporate HR leaders and industry heads, receiving industry validation on real-time biometric transmission and edge reliability.',
  },
  {
    id: '03',
    year: 'TECHNICAL TRAINING & MENTORSHIP',
    title: 'INDUSTRY TECH & DATA RESILIENCE TRAINING',
    organization: 'MENTORED BY MUKESH JAIN SIR (TECH EXECUTIVE & AUTHOR)',
    description:
      'Completed advanced technical mentorship and industry readiness training under the guidance of Mukesh Jain Sir, mastering high-level system architecture, product scaling, and enterprise engineering workflows.',
  },
  {
    id: '04',
    year: 'SPACE INNOVATION & AI CERTIFICATION (AUG 2026)',
    title: 'AI/ML FOR GEODATA ANALYTICS CERTIFICATION',
    organization: 'ISRO - INDIAN INSTITUTE OF REMOTE SENSING (IIRS), DEHRADUN',
    description:
      'Earned official certified technical training by ISRO/IIRS focused on AI/ML algorithms applied to geospatial intelligence, remote sensing satellite datasets, and telemetry analytics.',
  },
  {
    id: '05',
    year: 'INTERNSHIPS & HARDWARE PROTOTYPING',
    title: 'IOT & DIGITAL ELECTRONICS INTERN',
    organization: 'CODEALPHA & DIGITAL HARDWARE PROTOTYPING',
    description:
      'Engineered embedded IoT telemetry pipelines on ESP8266/Arduino microcontrollers. Completed intensive practical training in digital electronics, VLSI logic, and circuit prototyping.',
  },
  {
    id: '06',
    year: 'HONORS & LEADERSHIP',
    title: 'PUBLISHED AUTHOR & IIT BOMBAY CAMPUS AMBASSADOR',
    organization: 'JOIREM JOURNAL, E-CELL IIT BOMBAY, DIPEX 2026, IETE NLPC',
    description:
      'Published research on ESP32 edge vision in JOIREM Journal. Represented E-Cell, IIT Bombay (2024-2025), and presented embedded innovations at DIPEX 2026, MIT-WPU Space Axpo, and IETE Pune.',
  },
];

export default timelineData;
