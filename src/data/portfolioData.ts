export type ProjectCategory = 'all' | 'flight-controllers' | 'power-esc' | 'wireless';

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface RevisionHistoryEntry {
  text: string;
  images?: ProjectImage[];
}

export type RevisionHistoryItem = string | RevisionHistoryEntry;

export interface HardwareProject {
  id: string;
  title: string;
  revision: string;
  category: string;
  categoryLabel: string;
  year: string;
  stackup: string;
  thumbnail: string;
  thumbnailAlt: string;
  images?: ProjectImage[];
  summary: string;
  architectureNotes: string[];
  keySpecs: { label: string; value: string }[];
  revHistory: RevisionHistoryItem[];
  githubUrl: string;
  featured: boolean;
}

export interface SkillGroup {
  title: string;
  summary: string;
  items: {
    name: string;
    detail: string;
  }[];
}

export interface RevisionRow {
  revision: string;
  mcu: string;
  imu: string;
  layers: string;
  powerStage: string;
  interfaces: string;
}

export const ENGINEER_PROFILE = {
  name: 'John Martin',
  role: 'Hardware Prototyping & Validation Specialist',
  location: 'Durham, NC',
  email: 'johnrhmartin@gmail.com',
  githubUrl: 'https://github.com/gemsjohn',
  linkedinUrl: 'https://www.linkedin.com/in/johnathan-martin-9a3813159/',
  // TODO: Replace with your own workbench photo when available
  heroImage: '/src/assets/images/hero_hardware_workbench.jpg',
  heroImageAlt:
    'Hardware engineering workbench with soldering station and a custom built drone sitting on a scale.',
};

export const HERO_METRICS = [
  { value: '6', label: 'STM32F4 FC Revisions' },
  { value: '3-4 A', label: 'Continuous 1S Motor Driver' },
  { value: '2-Layer', label: 'KiCad Prototype PCBs' },
  { value: '8 kHz', label: 'SPI DMA Gyro Loop Rate' },
];

export const HARDWARE_PROJECTS: HardwareProject[] = [
  {
    id: 'stm32f4-fc-v6',
    title: 'STM32F4 Mini Drone Flight Controller',
    revision: 'v6',
    category: 'flight-controllers',
    categoryLabel: 'Flight Controller',
    year: '2026',
    stackup: '2-Layer FR4 · KiCad + JLCPCB SMT',
    thumbnail: '/src/assets/images/stm32f4_flight_controller_v6.png',
    thumbnailAlt:
      'Green 2-layer STM32F4 flight controller v6 PCB layout showing BlackPill header footprint, TPS63001 buck-boost stage, ICM-42688-P IMU, CRSF/FTDI headers, and four corner PWM motor pads',
    images: [
      {
        src: '/src/assets/images/stm32f4_flight_controller_v6.png',
        alt: 'Green 2-layer STM32F4 flight controller v6 PCB layout showing BlackPill header footprint, TPS63001 buck-boost stage, ICM-42688-P IMU, CRSF/FTDI headers, and four corner PWM motor pads',
      },
      {
        src: '/src/assets/images/stm32f4_flight_controller_alt1.jpg',
        alt: 'Green 2-layer STM32F4 flight controller v6 PCB layout showing BlackPill header footprint, TPS63001 buck-boost stage, ICM-42688-P IMU, CRSF/FTDI headers, and four corner PWM motor pads',
      },
      {
        src: '/src/assets/images/stm32f4_flight_controller_alt2.jpg',
        alt: 'Green 2-layer STM32F4 flight controller v6 PCB layout showing BlackPill header footprint, TPS63001 buck-boost stage, ICM-42688-P IMU, CRSF/FTDI headers, and four corner PWM motor pads',
      },
    ],
    summary:
      'Custom 2-layer flight controller carrier built in KiCad around an STM32F4 BlackPill MCU, pairing a TPS63001 buck-boost power stage and ferrite-filtered 3.3V rail with an ICM-42688-P 6-axis MEMS IMU.',
    architectureNotes: [
      'Designed around a 40-pin STM32F4 BlackPill carrier footprint with dedicated ST-LINK programming access, FTDI serial header (GND/RX/TX), and CRSF receiver port (TX/RX/5V/GND).',
      'Integrated a TI TPS63001 buck-boost converter (U2) with a Coilcraft XAL4030 3.3 uH shielded inductor (L1), 220 uF 16V bulk electrolytic capacitor (C5), and 10 uF / 22 uF ceramic filtering (C6, C7) to maintain stable regulation under battery load.',
      'Isolated the ICM-42688-P MEMS IMU (U1) supply via a 600 Ohm @ 100 MHz ferrite bead (FB1) feeding a dedicated filtered 3v3f rail with tiered 0402/0805 decoupling (10 uF, 2.2 uF, 100 nF, 10 nF) and silkscreen XYZ orientation markings.',
    ],
    keySpecs: [
      { label: 'MCU Carrier', value: 'STM32F4' },
      { label: 'IMU Sensor', value: 'ICM-42688-P' },
      { label: 'Power Reg', value: 'TPS63001 Buck-Boost' },
      { label: 'Rail Filtering', value: 'FB1 600Ω@100MHz → 3v3f' },
      { label: 'Interfaces', value: 'CRSF · FTDI' },
      { label: 'Assembly', value: 'JLCPCB SMT + Manual Soldering' },
    ],
    revHistory: [
      {
        text: 'v6: All previous versions used a manually soldered 220uF electrolic bulk capacitor across the battery terminals to smooth out sudden voltage dips when adjusting throttle. In this version the bulk capacitor was surface mounted by JLCPCB. The 5v buck-boost convert was successully integrated on board, which reduced weight and additional manual soldering. This flight controller performs great indoors and outdoors. On a 1S lipo, flight time is around 2-3 minutes.',
        images: [
          {
            src: '/src/assets/images/stm32f4_flight_controller_v6.png',
            alt: 'STM32F4 flight controller v6 PCB layout',
          },
        ],
      },
      {
        text: 'v5: This was the first version that took flight. The on board motor drivers from v4 were removed and redesigned to be small individual PCBs. The only surface mounted components were the IMU and its complementary capicitors and the ceramic decoupling capacitor between the battery negative and STM32F4 MCU ground terminals.',
        images: [
          {
            src: '/src/assets/images/stm32f4_flight_controller_v5.png',
            alt: 'STM32F4 flight controller v5 PCB layout',
          },
        ],
      },
      {
        text: 'v4: Removed the integrated buck-boost converter in an attempt to resolve the issues from v3. The four motor drivers from v3 remained. However, I discovered that the motor controllers caused EMF disruptions to the STM32F4 MCU when applying throttle. The drone could not take flight.',
        images: [
          {
            src: '/src/assets/images/stm32f4_flight_controller_v4.png',
            alt: 'STM32F4 flight controller v4 PCB layout',
          },
        ],
      },
      {
        text: 'v3: The surface mounted ICM-42688-P IMU now uses integrated wire tracks. I attempted to integrate a buck-boost converter and the four motor drivers on board to reduce weight but the STM32F4 MCU would not power on and therefore the drone could not take flight.',
        images: [
          {
            src: '/src/assets/images/stm32f4_flight_controller_v3.png',
            alt: 'STM32F4 flight controller v3 PCB layout',
          },
        ],
      },
      {
        text: 'v2: Added a surface mounted ceramic decoupling capacitor between the power source and the STM32F4 MCU to solve the power / voltage regulation issues from v1. However, weight remained a problem as the flight controller plus the 4 in 1 motor driver PCB were too heavy for the drone to take flight.',
        images: [
          {
            src: '/src/assets/images/stm32f4_flight_controller_v2.png',
            alt: 'STM32F4 flight controller v2 PCB layout',
          },
        ],
      },
      {
        text: 'v1: The only surface mounted component was the ICM-42688-P IMU sensor and its complementary capacitors. The IMU tracks lead to empty pin headers. Also, there were empty pin header footprints for an STM32F4 MCU, 3.3v regulator, and a switch. I manually soldered wires between the IMU and MCU. This version had issues with power / voltage regulation and weight.',
        images: [
          {
            src: '/src/assets/images/stm32f4_flight_controller_v1.png',
            alt: 'STM32F4 flight controller v1 PCB layout',
          },
        ],
      },
    ],
    githubUrl: 'https://github.com/gemsjohn',
    featured: true,
  },
  {
    id: 'lil-esc-v3',
    title: '1S Brushed Motor Driver for 8520 Motors',
    revision: 'v3',
    category: 'power-esc',
    categoryLabel: 'Power Electronics',
    year: '2026',
    stackup: '2-Layer FR4 · KiCad + JLCPCB SMT',
    thumbnail: '/src/assets/images/8520_motor_driver_v3.png',
    thumbnailAlt:
      'Compact green 2-layer lil-esc v3 motor driver PCB showing AO3400A SOT-23 MOSFET, 1N5819 SOD-123 flyback diode, 100nF 0402 capacitor, and M+/M- motor pads',
    images: [
      {
        src: '/src/assets/images/8520_motor_driver_v3.png',
        alt: 'Compact green 2-layer lil-esc v3 motor driver PCB showing AO3400A SOT-23 MOSFET, 1N5819 SOD-123 flyback diode, 100nF 0402 capacitor, and M+/M- motor pads',
      },
      {
        src: '/src/assets/images/8520_motor_driver_alt1.jpg',
        alt: 'Compact green 2-layer lil-esc v3 motor driver PCB showing AO3400A SOT-23 MOSFET, 1N5819 SOD-123 flyback diode, 100nF 0402 capacitor, and M+/M- motor pads',
      },
      {
        src: '/src/assets/images/8520_motor_driver_alt2.jpg',
        alt: 'Compact green 2-layer lil-esc v3 motor driver PCB showing AO3400A SOT-23 MOSFET, 1N5819 SOD-123 flyback diode, 100nF 0402 capacitor, and M+/M- motor pads',
      },
    ],
    summary:
      'Compact single-channel low-side MOSFET Electronic Speed Controller ("lil-esc") designed to drive 1S 8520 coreless brushed quadcopter motors directly from flight controller PWM outputs.',
    architectureNotes: [
      'Uses an Alpha & Omega AO3400A N-channel MOSFET (Q1, SOT-23) as a low-side PWM switch capable of sustaining 3–4 A continuous motor current on 1S LiPo power.',
      'Incorporates a 1N5819 Schottky flyback diode (D1, SOD-123) across the M+ / M- motor terminals to safely clamp inductive kickback during high-frequency PWM switching.',
      'Includes a 100 nF 0402 decoupling capacitor (C6) and oversized +, PWM, -, M+, and M- surface pads for robust point-to-point wire harness soldering and field rework.',
    ],
    keySpecs: [
      { label: 'Continuous Current', value: '3–4 A (1S LiPo)' },
      { label: 'Target Load', value: '8520 Coreless Brushed Motor' },
      { label: 'Power Switch', value: 'AO3400A N-MOSFET' },
      { label: 'Flyback Diode', value: '1N5819 Schottky' },
      { label: 'Decoupling', value: '100 nF 0402 Ceramic' },
      { label: 'Assembly', value: 'JLCPCB SMT' },
    ],
    revHistory: [
      {
        text: 'v3: Included the missing positive terminal with the proper track. Works great, looks more uniform.',
        images: [
          {
            src: '/src/assets/images/8520_motor_driver_v3.png',
            alt: 'Brushed Motor Driver v3 PCB layout',
          },
        ],
      },
      {
        text: 'v2: I split the 4 in 1 motor driver PCB into individual pieces which reduced weight and kept the PCB layout simple. I forgot a positive terminal but hardwired to the schottky diode as needed and the motor driver worked great.',
        images: [
          {
            src: '/src/assets/images/8520_motor_driver_v2.png',
            alt: 'Brushed Motor Driver v2 PCB layout',
          },
        ],
      },
      {
        text: 'v1: This 4 in 1 motor driver PCB mounted to the top of the first four versions of my STM32F4 mini drone flight controllers. All components were manually soldered. It worked as intended but it was too heavy and every gram counts on a mini drone counts, so it required changes.',
        images: [
          {
            src: '/src/assets/images/8520_motor_driver_v1.png',
            alt: 'Brushed Motor Driver v1 PCB layout',
          },
        ],
      },
    ],
    githubUrl: 'https://github.com/gemsjohn',
    featured: true,
  },
  {
    id: 'esp32-s3-wroom-v1',
    title: 'Custom ESP32-S3-WROOM-1 Microcontroller Board',
    revision: 'v1',
    category: 'wireless',
    categoryLabel: 'ESP32 & Wireless',
    year: '2026',
    stackup: 'FR4 · KiCad + JLCPCB SMT',
    thumbnail: '/src/assets/images/esp32_v1.png',
    thumbnailAlt:
      'Custom ESP32-S3-WROOM-1-N16R2 microcontroller PCB with USB Type-C connector, AMS1117-3.3 regulator, ESD protection diodes, and Boot/Reset tactile switches',
    images: [
      {
        src: '/src/assets/images/esp32_v1.png',
        alt: 'Custom ESP32-S3-WROOM-1-N16R2 microcontroller PCB with USB Type-C connector, AMS1117-3.3 regulator, ESD protection diodes, and Boot/Reset tactile switches',
      },
      {
        src: '/src/assets/images/esp32_alt1.jpg',
        alt: 'Custom ESP32-S3-WROOM-1-N16R2 microcontroller PCB with USB Type-C connector, AMS1117-3.3 regulator, ESD protection diodes, and Boot/Reset tactile switches',
      },
      {
        src: '/src/assets/images/esp32_alt2.jpg',
        alt: 'Custom ESP32-S3-WROOM-1-N16R2 microcontroller PCB with USB Type-C connector, AMS1117-3.3 regulator, ESD protection diodes, and Boot/Reset tactile switches',
      },
      {
        src: '/src/assets/images/esp32_alt3.gif',
        alt: 'Custom ESP32-S3-WROOM-1-N16R2 microcontroller PCB with USB Type-C connector, AMS1117-3.3 regulator, ESD protection diodes, and Boot/Reset tactile switches',
      },

    ],
    summary:
      'First custom microcontroller board built around the ESP32-S3-WROOM-1-N16R2 module—designed from scratch in KiCad with USB-C power/data, ESD protection, 3.3 V regulation, and assembled via JLCPCB turnkey SMT.',
    architectureNotes: [
      'Centered on the Espressif ESP32-S3-WROOM-1-N16R2 module (U2) as a first-attempt custom microcontroller board designed in KiCad and fully assembled by JLCPCB.',
      'Integrates an HRO TYPE-C-31-M-12 USB-C receptacle (J1) with 5.1 kΩ CC pull-down resistors (R1, R2) for 5 V host negotiation and three LESD5D5.0CT1G SOD-523 ESD diodes (D2–D4) for transient protection.',
      'Steps 5 V USB input down to 3.3 V using a 1N5819WS Schottky diode (D1) and AMS1117-3.3 LDO regulator (U1), filtered by distributed 10 µF (C1, C2, C4, C8), 1 µF (C6), and 100 nF (C3, C5, C7, C10) 0805 capacitors.',
      'Provides dual PTS810 tactile pushbuttons (SW1, SW2) with 10 kΩ pull-up resistors (R5, R6) for Boot/Reset control and dual 0603 red indicator LEDs (D5, D6) with 220 Ω (R4) and 75 Ω (R3) resistors.',
    ],
    keySpecs: [
      { label: 'MCU Module', value: 'ESP32-S3 (N16R2)' },
      { label: 'Flash / PSRAM', value: '16 MB / 2 MB' },
      { label: 'USB Interface', value: 'Type-C' },
      { label: 'Power Reg.', value: 'AMS1117-3.3 (5V→3.3V)' },
      { label: 'Controls', value: '2x PTS810 Pushbuttons' },
      { label: 'Assembly', value: 'JLCPCB SMT' },
    ],
    revHistory: [
      {
        text: 'v1: Works great with no issues. Paired it with a custom controller that I designed to control three.js web games wirelessly (demo video below). ',
        images: [
          {
            src: '/src/assets/images/esp32_v1.png',
            alt: 'Custom ESP32 v1 PCB layout',
          },
          {
            src: '/src/assets/images/esp32_alt3.gif',
            alt: 'Custom ESP32 v1 PCB layout',
          },
        ],
      },
    ],
    githubUrl: 'https://github.com/gemsjohn',
    featured: true,
  },
];

export const STM32_REVISION_MATRIX: RevisionRow[] = [
  // TODO: Update earlier rows with your actual Rev 1–5 specs or remove placeholder rows manually
  {
    revision: 'Rev 1 (Placeholder)',
    mcu: 'STM32F4 (BlackPill)',
    imu: 'Placeholder IMU',
    layers: '2-Layer FR4',
    powerStage: 'Placeholder Power Stage',
    interfaces: '2.54 mm Headers · ST-LINK',
  },
  {
    revision: 'Rev 3–5 (Placeholder)',
    mcu: 'STM32F4 (BlackPill)',
    imu: 'ICM-42688-P Iteration',
    layers: '2-Layer FR4',
    powerStage: 'TPS63001 Buck-Boost Tuning',
    interfaces: 'CRSF · FTDI · PWM',
  },
  {
    revision: 'Rev 6 (Current)',
    mcu: 'STM32F4 (BlackPill Carrier)',
    imu: 'ICM-42688-P (U1 · PQFN-14)',
    layers: '2-Layer FR4 (JLCPCB SMT)',
    powerStage: 'TPS63001 + Coilcraft 3.3uH + FB1 3v3f Filter',
    interfaces: 'CRSF · FTDI · ST-LINK · 4x +/PWM/-',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'ECAD & PCB Design',
    summary: 'Multi-revision schematic capture, layout iteration, and turnkey SMT fabrication prep in KiCad.',
    items: [
      { name: 'KiCad Schematic & Layout', detail: 'Multi-revision PCB design, DRC verification, and placement/routing optimization' },
      { name: 'SMT Manufacturing Release', detail: 'Complete Gerber, BOM, and Component Placement List (CPL) generation for JLCPCB' },
      { name: 'Power & Sensor Subsystems', detail: 'TPS63001 buck-boost layout, ICM-42688-P MEMS IMU routing, ferrite bead filtering' },
      { name: 'Discrete & Driver Circuits', detail: 'AO3400A MOSFET switching stages, 1N5819 flyback protection, passive decoupling' },
    ],
  },
  {
    title: 'Electronics Assembly & Lab Bench',
    summary: 'Precision manual soldering, wire harness integration, and systematic board bring-up.',
    items: [
      { name: 'Through-Hole & Wire Soldering', detail: 'Hundreds of components hand-soldered with temperature-controlled iron' },
      { name: 'Digital Multimeter Diagnostics', detail: 'Continuity, voltage rail verification, resistance checks, and short detection' },
      { name: 'Prototype Bring-Up & Rework', detail: 'Post-SMT connector/harness assembly, polarity verification, and load testing' },
      { name: 'Point-to-Point Wiring', detail: 'Perfboard prototyping, battery leads, and custom ESC-to-motor harnesses' },
    ],
  },
  {
    title: 'Test, Validation & Quality Procedures',
    summary: 'Five years of regulated validation execution, root-cause documentation, and audit compliance in the clinical trials (GxP) industry—bringing formal verification rigor to hardware prototyping.',
    items: [
      { name: 'Formal Test Execution', detail: 'IQ/OQ/PQ/UAT validation protocols, structured test scripts, and acceptance criteria' },
      { name: 'Root-Cause & CAPA', detail: 'Defect investigation, anomaly logging, deviation/CAPA documentation, and fix verification' },
      { name: 'SOPs & Compliance', detail: 'SOP authoring, vendor qualification tracking, and calibration/periodic review schedules' },
      { name: 'Regulatory Audits', detail: 'External audit evidence presentation and technical compliance questionnaires' },
    ],
  },
  {
    title: 'Software & Engineering Tooling',
    summary: 'Version control, scripting, and collaborative issue tracking alongside hardware development.',
    items: [
      { name: 'JavaScript & Node.js', detail: 'Full-stack coding foundation (UNC-Chapel Hill Bootcamp) for tooling and test scripts' },
      { name: 'Git Version Control', detail: 'Managing KiCad revisions, BOM tracking, and software/firmware repositories' },
      { name: 'STM32F4 & Flight Ecosystems', detail: 'ST-LINK flashing, FTDI UART debugging, CRSF receiver integration, flight validation' },
    ],
  },
];

export const RESUME_EXPERIENCE = [
  {
    period: '2023 – Present',
    role: 'Independent Electronics Builder & Caregiver (Planned Career Break)',
    organization: 'Durham, NC',
    bullets: [
      'Designed, iterated, and troubleshot 6 prototype revisions of an STM32F4-based flight controller and v3 MOSFET-driver ESCs (lil-esc) in KiCad through successful remote-controlled flight.',
      'Resolved component placement and routing challenges across board revisions, including ICM-42688-P IMU placement/filtering (FB1 3v3f rail) and TPS63001 buck-boost converter layout.',
      'Generated complete BOMs, Gerbers, and Component Placement Lists (CPL) for JLCPCB SMT assembly, followed by manual wire-harness soldering, multimeter rail verification, and flight validation.',
    ],
  },
  {
    period: '2020 – 2023',
    role: 'Manager, Technology QA & Compliance',
    organization: 'WCG · Durham, NC',
    bullets: [
      'Authored Standard Operating Procedures (SOPs), led root-cause investigations for deviations/CAPAs, and maintained compliance schedules for vendor qualifications and periodic reviews.',
      'Planned and oversaw formal validation testing (IQ/OQ/PQ/UAT) for tablet-based clinical assessment applications, building repeatable test scripts and acceptance criteria.',
      'Presented quality procedures during external regulatory audits, completed technical compliance questionnaires, and collaborated with engineering teams to isolate and resolve failures.',
    ],
  },
  {
    period: '2019 – 2020',
    role: 'Validation Specialist → Validation Supervisor',
    organization: 'VeraSci (Acquired by WCG) · Durham, NC',
    bullets: [
      'Executed formal validation test protocols on tablet clinical assessment applications; documented test results, logged anomalies, and verified fixes with engineering teams.',
      'Trained and mentored validation specialists on test execution accuracy, data review, and regulatory documentation standards.',
    ],
  },
  {
    period: '2015 – 2023',
    role: 'Early Personal Electronics Projects (Ongoing Hobbyist Experience)',
    organization: 'Durham, NC',
    bullets: [
      'Hand-soldered hundreds of discrete components (MOSFETs, resistors, capacitors, LEDs, copper/aluminum interconnects) onto solderable PCBs and perfboards using a temperature-controlled soldering iron.',
      'Built, tested, and debugged custom circuits using a digital multimeter to verify polarity, continuity, and load behavior.',
    ],
  },
];

export const RESUME_EDUCATION = {
  degree: 'Bachelor of Science in Physics',
  school: 'North Carolina Central University · Durham, NC',
  year: '2015',
  focus:
    'Additional Training: Full Stack Coding Bootcamp (Certificate of Completion) — UNC-Chapel Hill, Chapel Hill, NC (2022)',
};