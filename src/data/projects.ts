export interface Metric {
  label: string;
  value: string;
}

export interface CaseStudyArchitectureItem {
  title: string;
  detail: string;
}

export interface CaseStudyResultItem {
  label: string;
  detail: string;
}

export interface ProjectCaseStudy {
  overview: string;
  architecture: CaseStudyArchitectureItem[];
  results: CaseStudyResultItem[];
}

export interface Project {
  number: string;
  title: string;
  category: string;
  shortTag?: string;
  timeline?: string;
  description: string;
  keyMetricsStrip?: string[];
  githubUrl: string;
  githubLabel?: string;
  linkedinUrl: string;
  linkedinLabel?: string;
  paperUrl?: string;
  paperLabel?: string;
  tech: string[];
  metrics: Metric[];
  caseStudy?: ProjectCaseStudy;
}

export const projectsData: Project[] = [
  {
    number: '01',
    title: 'CARDIOEDGE — EDGE-AI ECG ARRHYTHMIA DETECTOR',
    category: 'EMBEDDED SYSTEMS & TINYML // HARDWARE + EDGE AI',
    shortTag: 'STM32 • TINYML',
    timeline: 'DEC 2026',
    description:
      'Standalone, fully offline real-time ECG arrhythmia detection running on an STM32F103C8T6 ("Blue Pill") with < 25 ms on-chip inference latency and 96.40% test accuracy.',
    keyMetricsStrip: ['96.40% Accuracy', '< 25 ms Latency', '~11.78 KB INT8 Model'],
    githubUrl: 'https://github.com/Shaikhs786/CardioEdge-STM32-ECG-Arrhythmia-Detector',
    githubLabel: 'EXPLORE REPO',
    linkedinUrl: '',
    linkedinLabel: 'VIEW ARCHITECTURE',
    paperUrl:
      'https://joirem.com/wp-content/uploads/journal/published_paper/volume-04/issue-12/J_z3yU8Kvw.pdf',
    paperLabel: 'PUBLISHED PAPER',
    tech: [
      'STM32F103C8T6',
      'Embedded C/C++',
      'TinyML (INT8 1D-CNN)',
      'AD8232 ECG',
      'I2C / ADC',
      'OpenOCD',
      'ST-Link V2',
    ],
    metrics: [
      { label: 'TEST ACCURACY', value: '96.40% (20,000 Beats)' },
      { label: 'INFERENCE LATENCY', value: '< 25 ms On-Chip' },
      { label: 'MODEL FOOTPRINT', value: '~11.78 KB INT8 1D-CNN' },
    ],
    caseStudy: {
      overview:
        'CardioEdge is an offline biomedical hardware prototype engineered to acquire Lead-I cardiac biopotentials, compute live heart rate (BPM), and classify cardiac rhythms directly on an STM32F103C8T6 microcontroller (72 MHz ARM Cortex-M3, 128 KB Flash, 20 KB SRAM) without relying on cloud servers, Wi-Fi, or a companion smartphone.',
      architecture: [
        {
          title: 'Deterministic 250 Hz Acquisition & DSP',
          detail:
            "Samples ECG signals from an AD8232 analog front-end via the STM32's 12-bit ADC (PA0) at a strict 4000 µs (250 Hz) interval, buffering a 300-sample (1.2 s) sliding window with mid-rail DC baseline removal (2048.0), exponential smoothing, and adaptive-threshold R-peak detection.",
        },
        {
          title: 'Ultra-Compact INT8 1D-CNN (~11.78 KB)',
          detail:
            'Trained a 1D Convolutional Neural Network on the MIT-BIH Arrhythmia Database (resampled to 250 Hz) and applied TensorFlow Lite INT8 post-training quantization so the model coexists smoothly alongside the SSD1306 I2C OLED display buffer (PB6/PB7).',
        },
        {
          title: 'Hardware Lead-Off Safety Interlock',
          detail:
            'Continuously monitors AD8232 LO- (PA1) and LO+ (PA2) comparator pins to pause inference immediately and display CHECK ECG PADS! whenever an electrode detaches or loses skin contact.',
        },
        {
          title: '50 Hz Mains Interference Isolation',
          detail:
            'Resolved SMPS charger noise (which initially caused R-peak double-counting around 187–197 BPM) via isolated 5V battery/power-bank operation and optimized Right-Leg Drive (RL) placement.',
        },
        {
          title: 'Bare-Metal Build & Flashing',
          detail:
            'Compiled raw firmware binaries using arm-none-eabi-gcc and flashed directly to 0x08000000 over SWD using OpenOCD and ST-Link V2.',
        },
      ],
      results: [
        {
          label: 'Test Accuracy',
          detail: '96.40% across 20,000 unseen MIT-BIH test beats (94.53% arrhythmia sensitivity, 96.88% normal specificity)',
        },
        {
          label: 'On-Chip Inference Latency',
          detail: '< 25 ms per 1.2 s ECG window',
        },
        {
          label: 'Model Footprint',
          detail: '~11.78 KB (INT8 quantized C header array)',
        },
      ],
    },
  },
  {
    number: '02',
    title: 'AAPADAMITRA (IoT Dam Safety & Telemetry System)',
    category: 'HYDROLOGICAL TELEMETRY & DAM SAFETY',
    shortTag: 'IOT TELEMETRY • ESP32',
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
    number: '03',
    title: 'ORBITAL WATCH (SPACE SITUATIONAL AWARENESS)',
    category: 'SPACE-TECH & SATELLITE ORBITAL DYNAMICS',
    shortTag: 'SPACE-TECH • ORBITAL',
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
    number: '04',
    title: 'WILD ANIMAL DETECTION & ALERT SYSTEM (AGRI-EYE)',
    category: 'SMART AGRICULTURE & EDGE VISION',
    shortTag: 'EDGE VISION • ESP32-CAM',
    description:
      'Edge vision intruder monitoring node combining ESP32-CAM and PIR motion sensing. Captures intrusion snapshots under 2-second alert latency and dispatches real-time telemetry alerts via Telegram Bot API. Co-authored research published in JOIREM Journal.',
    githubUrl: 'https://github.com/Shaikhs786/Wild-Animal-Detection-Alert-System.git',
    githubLabel: 'GITHUB REPO',
    linkedinUrl: 'https://www.linkedin.com/posts/shaikhsulemandaud_iot-embeddedsystems-esp32-activity-7430580990986772480-YLU9',
    linkedinLabel: 'LINKEDIN POST',
    paperUrl:
      'https://joirem.com/wp-content/uploads/journal/published_paper/volume-04/issue-1/J_XPj6bIJ3.pdf',
    paperLabel: 'PUBLISHED PAPER',
    tech: ['ESP32-CAM', 'PIR SENSOR', 'TELEGRAM API', 'EMBEDDED C', 'EDGE IOT'],
    metrics: [
      { label: 'PUBLICATION', value: 'JOIREM Journal' },
      { label: 'HARDWARE', value: 'ESP32-CAM & PIR Sensors' },
      { label: 'DISPATCH', value: 'Telegram Instant API (<2s Latency)' },
    ],
  },
  {
    number: '05',
    title: 'IOT-BASED HEALTH MONITORING SYSTEM (HEALTHGUARD)',
    category: 'HEALTHCARE TELEMETRY & REMOTE MONITORING',
    shortTag: 'BIOMETRIC IOT • FLASK',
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
    number: '06',
    title: 'FARM-TO-FORTUNE: EDGE-AI AGRI TELEMETRY (SIH 2026)',
    category: 'AGRI-TECH & LOW-LATENCY TELEMETRY PIPELINES',
    shortTag: 'AGRI-TECH • MQTT/HTTP',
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
    number: '07',
    title: 'GRAMIN — SOLAR DOCTOR (EDGE PHOTOVOLTAIC DIAGNOSTIC SYSTEM)',
    category: 'EDGE DIAGNOSTICS & RENEWABLE ENERGY // AVISHKAR ZONAL',
    shortTag: 'EDGE DIAGNOSTICS • PV SOLAR',
    timeline: 'AVISHKAR 2026 ZONAL QUALIFIER',
    description:
      'Offline edge-computed photovoltaic health diagnostic and power-loss calculation system built for rural solar installations. Uses an ESP8266 NodeMCU, INA219 high-side current/voltage sensor, calibrated LDR irradiance sensor, and local 0.96" SSD1306 OLED to detect soiling, shading, and panel degradation in real time without internet dependency.',
    githubUrl: 'https://lnkd.in/p/grF2A_3J',
    githubLabel: 'AVISHKAR ZONAL POST',
    linkedinUrl: 'https://github.com/Shaikhs786',
    linkedinLabel: 'VIEW PROFILE',
    tech: [
      'ESP8266 NodeMCU',
      'INA219 (Current/Power)',
      'Calibrated LDR',
      'SSD1306 OLED',
      'Embedded C',
      'Edge Diagnostics',
    ],
    metrics: [
      { label: 'RECOGNITION', value: 'Avishkar 2026 Zonal Round' },
      { label: 'SENSING', value: 'INA219 Current/Voltage + Calibrated LDR' },
      { label: 'INTERFACE', value: 'Offline 0.96" SSD1306 OLED Telemetry' },
    ],
  },
  {
    number: '08',
    title: 'IOT SMART PURSE & ANTI-THEFT TRACKER',
    category: 'EMBEDDED ASSET PROTECTION & TRACKING',
    shortTag: 'RFID • ASSET SECURITY',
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
    number: '09',
    title: 'LASER-BASED SECURITY & PERIMETER DEFENSE (ARDUINO NANO)',
    category: 'OPTOELECTRONIC SECURITY & HARDWARE INTERFACING',
    shortTag: 'OPTOELECTRONICS • NANO',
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
    number: '10',
    title: 'SMART SHOES FOR VISUALLY IMPAIRED ASSISTANCE',
    category: 'ASSISTIVE HARDWARE & WEARABLE ELECTRONICS',
    shortTag: 'ASSISTIVE WEARABLE',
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
    number: '11',
    title: 'AUTONOMOUS LINE-FOLLOWING ROBOT',
    category: 'EMBEDDED ROBOTICS & CLOSED-LOOP CONTROL',
    shortTag: 'EMBEDDED ROBOTICS • PWM',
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
