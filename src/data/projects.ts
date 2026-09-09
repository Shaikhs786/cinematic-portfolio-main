export interface Metric {
  label: string;
  value: string;
}

export interface Project {
  number: string;
  title: string;
  category: string;
  description: string;
  githubUrl: string;
  githubLabel?: string;
  linkedinUrl: string;
  linkedinLabel?: string;
  tech: string[];
  metrics: Metric[];
}

export const projectsData: Project[] = [
  {
    number: '01',
    title: 'AAPADAMITRA (IoT Dam Safety & Telemetry System)',
    category: 'HYDROLOGICAL TELEMETRY & DAM SAFETY',
    description:
      'Multi-sensor hydrological telemetry node built on ESP32 & Arduino. Monitors turbidity, reservoir water level, soil moisture, and pH levels, packaging metrics into structured JSON strings dispatched over HTTP REST with sub-2s latency directly to automated cloud sheets. Presented at DIPEX & Visiotech.',
    githubUrl: 'https://github.com/Shaikhs786/IoT-Dam-Monitoring-Firmware.git',
    githubLabel: 'GITHUB REPO',
    linkedinUrl: 'https://drive.google.com/file/d/15y2CqzDNsjDeOzxNq2FLVs4B34LINwHL/view?usp=sharing',
    linkedinLabel: 'WATCH DEMO',
    tech: ['ESP32', 'ARDUINO', 'TURBIDITY', 'REST APIS', 'JSON TELEMETRY', 'CLOUD LOGGING'],
    metrics: [
      { label: 'DOMAIN', value: 'Hydrological Telemetry & Safety' },
      { label: 'HARDWARE', value: 'ESP32 + Arduino Uno Sensor Node' },
      { label: 'TELEMETRY', value: 'HTTP REST JSON Payload (<2s Cycle)' },
    ],
  },
  {
    number: '02',
    title: 'ORBITAL WATCH (SPACE SITUATIONAL AWARENESS)',
    category: 'SPACE-TECH & SATELLITE ORBITAL DYNAMICS',
    description:
      'Telemetry-driven space situational awareness framework designed to visualize Low Earth Orbit (LEO) space debris trajectories, model collision hazards, and evaluate Kessler syndrome risks. Presented at SPACE AXPO 2026, MIT-WPU Pune.',
    githubUrl: 'https://github.com/Shaikhs786/Orbital_Watch.git',
    githubLabel: 'GITHUB REPO',
    linkedinUrl: 'https://www.linkedin.com/posts/shaikhsulemandaud_spacetech-spacesustainability-orbitaldebris-activity-7497876025343905792-KnW9',
    linkedinLabel: 'LINKEDIN POST',
    tech: ['SPACE-TECH', 'PYTHON', 'ORBITAL MECHANICS', 'TELEMETRY', 'DATA VISUALIZATION'],
    metrics: [
      { label: 'DOMAIN', value: 'Space Situational Awareness' },
      { label: 'CORE ENGINE', value: 'Python & Orbital Mechanics' },
      { label: 'TELEMETRY', value: 'Debris & Collision Hazard Analysis' },
    ],
  },
  {
    number: '03',
    title: 'WILD ANIMAL DETECTION & ALERT SYSTEM (AGRI-EYE)',
    category: 'SMART AGRICULTURE & EDGE VISION',
    description:
      'Edge vision intruder monitoring node combining ESP32-CAM and PIR motion sensing. Captures intrusion snapshots under 2-second alert latency and dispatches real-time telemetry alerts via Telegram Bot API. Co-authored research published in JOIREM Journal.',
    githubUrl: 'https://github.com/Shaikhs786/Wild-Animal-Detection-Alert-System.git',
    githubLabel: 'GITHUB REPO',
    linkedinUrl: 'https://www.linkedin.com/posts/shaikhsulemandaud_iot-embeddedsystems-esp32-activity-7430580990986772480-YLU9',
    linkedinLabel: 'LINKEDIN POST',
    tech: ['ESP32-CAM', 'PIR SENSOR', 'TELEGRAM API', 'EMBEDDED C', 'EDGE IOT'],
    metrics: [
      { label: 'PUBLICATION', value: 'JOIREM Journal' },
      { label: 'HARDWARE', value: 'ESP32-CAM & PIR Sensors' },
      { label: 'DISPATCH', value: 'Telegram Instant API (<2s Latency)' },
    ],
  },
  {
    number: '04',
    title: 'IOT-BASED HEALTH MONITORING SYSTEM (HEALTHGUARD)',
    category: 'HEALTHCARE TELEMETRY & REMOTE MONITORING',
    description:
      'Continuous patient vitals acquisition system using NodeMCU ESP8266, optical pulse sensors, and DHT11. Streams real-time biometric telemetry over HTTP at 5-second intervals to a multi-client Flask dashboard. Presented at NLPC-26 IETE Pune.',
    githubUrl: 'https://github.com/Shaikhs786/IoT-Health-Monitoring-System.git',
    githubLabel: 'GITHUB REPO',
    linkedinUrl: 'https://www.linkedin.com/posts/shaikhsulemandaud_iot-healthcareinnovation-nlpc2026-activity-7450937659562094592-LbUC',
    linkedinLabel: 'LINKEDIN POST',
    tech: ['NODEMCU', 'PULSE SENSOR', 'DHT11', 'FLASK', 'HTTP PROTOCOL', 'IOT'],
    metrics: [
      { label: 'RECOGNITION', value: 'NLPC-26 IETE Pune' },
      { label: 'HARDWARE', value: 'NodeMCU ESP8266 & Biometric Sensors' },
      { label: 'DASHBOARD', value: 'Multi-Client Flask HTTP Telemetry' },
    ],
  },
  {
    number: '05',
    title: 'FARM-TO-FORTUNE: EDGE-AI AGRI TELEMETRY (SIH 2026)',
    category: 'AGRI-TECH & LOW-LATENCY TELEMETRY PIPELINES',
    description:
      'Intelligent telemetry acquisition ecosystem architected for Smart India Hackathon. Deploys ESP32-CAM, capacitive soil moisture arrays, and NEO-6M GPS modules across MQTT and HTTP data pipelines for synchronized field-to-cloud telemetry.',
    githubUrl: 'https://github.com/Shaikhs786',
    githubLabel: 'GITHUB REPO',
    linkedinUrl: 'https://www.linkedin.com/in/shaikhsulemandaud/',
    linkedinLabel: 'VIEW PROFILE',
    tech: ['ESP32-CAM', 'NEO-6M GPS', 'MQTT', 'HTTP', 'EDGE SENSING', 'SIH 2026'],
    metrics: [
      { label: 'PLATFORM', value: 'Smart India Hackathon (SIH 2026)' },
      { label: 'HARDWARE', value: 'ESP32-CAM & NEO-6M GPS' },
      { label: 'PROTOCOL', value: 'Dual MQTT & HTTP Telemetry' },
    ],
  },
  {
    number: '06',
    title: 'IOT SMART PURSE & ANTI-THEFT TRACKER',
    category: 'EMBEDDED ASSET PROTECTION & TRACKING',
    description:
      'Compact personal security and tracking accessory using NodeMCU ESP8266 and an RC522 RFID reader module. Identifies tagged valuables inside the bag, prevents misplaced items, and transmits unauthorized opening alerts over local Wi-Fi. Developed for Hackspectra competition.',
    githubUrl: 'https://github.com/Shaikhs786',
    githubLabel: 'GITHUB REPO',
    linkedinUrl: 'https://www.linkedin.com/in/shaikhsulemandaud/',
    linkedinLabel: 'VIEW PROFILE',
    tech: ['NODEMCU', 'RFID RC522', 'ANTI-THEFT', 'EMBEDDED C', 'SMART WEARABLE'],
    metrics: [
      { label: 'HARDWARE', value: 'NodeMCU ESP8266 & RC522 RFID' },
      { label: 'SECURITY', value: 'Multi-Tag Anti-Theft Verification' },
      { label: 'CONNECTIVITY', value: 'Wi-Fi Alert Dispatch' },
    ],
  },
  {
    number: '07',
    title: 'LASER-BASED SECURITY & PERIMETER DEFENSE (ARDUINO NANO)',
    category: 'OPTOELECTRONIC SECURITY & HARDWARE INTERFACING',
    description:
      'Rapid-response optoelectronic perimeter alarm using an Arduino Nano, modulated laser diode transmitters, and photo-receiver arrays. Configured hardware interrupt routines to trigger instant acoustic alarms upon beam interruption.',
    githubUrl: 'https://github.com/Shaikhs786/Laser-Security-System.git',
    githubLabel: 'GITHUB REPO',
    linkedinUrl: 'https://www.linkedin.com/in/shaikhsulemandaud/',
    linkedinLabel: 'VIEW PROFILE',
    tech: ['ARDUINO NANO', 'LASER OPTICS', 'SENSOR INTERFACING', 'CIRCUIT DESIGN', 'HARDWARE DEBUGGING'],
    metrics: [
      { label: 'DOMAIN', value: 'Optoelectronic Perimeter Defense' },
      { label: 'HARDWARE', value: 'Arduino Nano & Laser-LDR Modules' },
      { label: 'INTERRUPT', value: 'Sub-millisecond Hardware Response' },
    ],
  },
  {
    number: '08',
    title: 'SMART SHOES FOR VISUALLY IMPAIRED ASSISTANCE',
    category: 'ASSISTIVE HARDWARE & WEARABLE ELECTRONICS',
    description:
      'Wearable assistive footwear built for visually impaired mobility. Integrates ultrasonic distance sensors with micro-vibration haptic motors and acoustic buzzers, providing directional tactile feedback as obstacle proximity changes.',
    githubUrl: 'https://github.com/Shaikhs786',
    githubLabel: 'GITHUB REPO',
    linkedinUrl: 'https://www.linkedin.com/in/shaikhsulemandaud/',
    linkedinLabel: 'VIEW PROFILE',
    tech: ['ARDUINO', 'ULTRASONIC SENSOR', 'HAPTIC FEEDBACK', 'ASSISTIVE TECH', 'CIRCUIT PROTOTYPING'],
    metrics: [
      { label: 'HARDWARE', value: 'Arduino Microcontroller & Ultrasonic Array' },
      { label: 'FEEDBACK', value: 'Haptic Vibration & Audio Proximity Cues' },
      { label: 'FORM FACTOR', value: 'Low-Power Ergonomic Wearable' },
    ],
  },
  {
    number: '09',
    title: 'AUTONOMOUS LINE-FOLLOWING ROBOT',
    category: 'EMBEDDED ROBOTICS & CLOSED-LOOP CONTROL',
    description:
      'High-precision wheeled autonomous robot powered by Arduino Nano. Interfaced an array of infrared reflectance sensors with differential motor drive PWM control, calibrated for low-latency trajectory correction on competitive racing tracks.',
    githubUrl: 'https://github.com/Shaikhs786',
    githubLabel: 'GITHUB REPO',
    linkedinUrl: 'https://www.linkedin.com/in/shaikhsulemandaud/',
    linkedinLabel: 'VIEW PROFILE',
    tech: ['ARDUINO NANO', 'ROBOTICS', 'IR SENSORS', 'PWM CONTROL', 'L298N', 'EMBEDDED C'],
    metrics: [
      { label: 'HARDWARE', value: 'Arduino Nano & L298N Motor Driver' },
      { label: 'SENSING', value: 'Multi-Channel IR Sensor Array' },
      { label: 'CONTROL', value: 'Calibrated Differential PWM Steering' },
    ],
  },
];

export default projectsData;
