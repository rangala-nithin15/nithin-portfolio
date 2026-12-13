export interface NavItem {
  id: string;
  label: string;
  href: `#${string}`;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Internship {
  company: string;
  role: string;
  period: string;
  highlights: string[];
}

export interface Project {
  title: string;
  stack: string[];
  summary: string;
  highlights: string[];
}

export interface Certification {
  title: string;
  issuer: string;
}

export type RoomHotspotId =
  | "developer"
  | "bookshelf"
  | "monitors"
  | "workbench"
  | "laptop";

export interface RoomHotspot {
  id: RoomHotspotId;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  details: string[];
  position: [number, number, number];
  cameraOffset: [number, number, number];
  lookAt: [number, number, number];
}

export type HardwareComponentId =
  | "cpu"
  | "motherboard"
  | "gpu"
  | "ssd"
  | "ram"
  | "microcontroller"
  | "network"
  | "cooling";

export interface SkillHardwareNode {
  id: HardwareComponentId;
  hardwareName: string;
  category: string;
  description: string;
  skills: string[];
  assembledPos: [number, number, number];
  explodedPos: [number, number, number];
  focusCamera: [number, number, number];
}

export type CareerMilestoneId =
  | "education"
  | "oasys"
  | "novacis"
  | "dreampi"
  | "future";

export interface CareerMilestone {
  id: CareerMilestoneId;
  stepNumber: string;
  organization: string;
  shortName: string;
  monogram: string;
  role: string;
  period: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
  accentColor: string;
  isAspiration?: boolean;
  positionX: number;
  height: number;
}

export type ProjectWorldId = "navigation" | "ocean" | "smarthome";

export interface ProjectWorkflowStep {
  label: string;
  detail: string;
}

export interface ProjectWorldMeta {
  id: ProjectWorldId;
  shortTitle: string;
  title: string;
  worldName: string;
  problem: string;
  solution: string;
  stack: string[];
  documentedFeatures: string[];
  award?: string;
  workflow: ProjectWorkflowStep[];
  limitationNote: string;
  githubProfileUrl: string;
  liveDemoUrl?: string;
  accentColor: string;
}

export type AchievementId =
  | "sai-ram-symposium"
  | "hindustan-hackathon"
  | "sjit-iot"
  | "jeppiaar-symposium";

export type TrophyType = "gold-cup" | "silver-cup" | "innovation-crystal" | "bronze-cup";

export interface AchievementItem {
  id: AchievementId;
  title: string;
  event: string;
  position: string;
  institution: string;
  date?: string;
  description: string;
  relatedProject?: string;
  trophyType: TrophyType;
  accentColor: string;
  positionX: number;
}

export type CertificationId =
  | "oracle-ai"
  | "meta-frontend"
  | "nptel-dbms"
  | "nptel-python";

export interface CertificationItem {
  id: CertificationId;
  title: string;
  issuer: string;
  date?: string;
  credentialId?: string;
  verificationUrl?: string;
  imageAvailable: boolean;
  imageUrl?: string;
  subjectArea: string;
  skills: string[];
  accentColor: string;
  positionX: number;
}

export type ContactChannelId = "github" | "linkedin" | "quickview" | "resume";

export interface ContactChannelItem {
  id: ContactChannelId;
  label: string;
  subtitle: string;
  description: string;
  actionLabel: string;
  href?: string;
  accentColor: string;
  positionX: number;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "achievements", label: "Achievements", href: "#achievements" },
  { id: "certifications", label: "Certifications", href: "#certifications" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const PORTFOLIO_DATA = {
  brand: "NITHIN.DEV",
  name: "RANGALA NITHIN",
  title: "Aspiring Software Engineer | Full Stack Developer",
  tagline:
    "Building at the intersection of software, computer vision and intelligent hardware.",
  location: "Chennai, India",
  summary:
    "Computer Science undergraduate with hands-on experience in full-stack web development, IoT, and computer vision. Built and deployed applications spanning an AI-powered Tamil technical education platform, an AI resume builder SaaS, and embedded systems projects integrating ESP32 microcontrollers with real-time computer vision pipelines. Completed three software development internships across IoT R&D and web development.",
  links: {
    github: "https://github.com/rangala-nithin15",
    linkedin: "https://linkedin.com/in/rangala-nithin",
  },
  resumeAvailability: {
    publicPdfAvailable: false,
    noticeTitle: "Public Resume PDF Unavailable",
    noticeDescription:
      "The original resume PDF contains private contact information and is not publicly hosted. You can inspect all verified academic, internship, project, and certification details directly via Recruiter Quick-View or Recruiter Mode, or connect via LinkedIn and GitHub.",
  },
  education: {
    institution: "St. Joseph's Institute of Technology, Chennai",
    degree: "Bachelor of Engineering, Computer Science and Engineering",
    period: "2024 – 2028",
    cgpa: "7.24 / 10",
  },
  skills: [
    {
      category: "Languages",
      items: ["Python", "JavaScript", "C", "Java", "C++"],
    },
    {
      category: "Web Development",
      items: ["HTML5", "CSS3", "React.js", "Node.js"],
    },
    {
      category: "Databases",
      items: ["MongoDB", "MySQL", "SQL"],
    },
    {
      category: "AI / Computer Vision / IoT",
      items: [
        "OpenCV",
        "MediaPipe",
        "ESP32",
        "Arduino",
        "Embedded Systems",
        "Sensor Integration",
      ],
    },
    {
      category: "Tools & Core Concepts",
      items: [
        "Git",
        "GitHub",
        "VS Code",
        "Arduino IDE",
        "Postman",
        "Data Structures",
        "Algorithms",
        "OOP",
        "DBMS",
      ],
    },
  ] satisfies SkillCategory[],
  internships: [
    {
      company: "DreamPi Technologies (A Venture of Draxel Product Innovations)",
      role: "Software Developer Intern",
      period: "Jun 2026 – Jul 2026",
      highlights: [
        "Contributed to ongoing product development initiatives as part of the engineering team, supporting feature implementation across development cycles.",
        "Assisted with testing and validation tasks, following established software engineering practices to maintain code quality.",
      ],
    },
    {
      company: "Novacis Digital Pvt. Ltd.",
      role: "Web Development Intern",
      period: "Dec 2025",
      highlights: [
        "Developed responsive user interfaces using HTML and CSS as part of ongoing frontend development tasks.",
        "Collaborated with the development team on web development tasks, translating design requirements into functional UI components.",
      ],
    },
    {
      company: "OASYS Cybernetics Pvt. Ltd.",
      role: "Research & Development Intern (IoT)",
      period: "Jun 2025",
      highlights: [
        'Contributed to the R&D team\'s "Smart Timer" project, working on embedded systems and microcontroller-based prototyping.',
        "Assisted with sensor integration and prototype development for real-time IoT applications.",
      ],
    },
  ] satisfies Internship[],
  projects: [
    {
      title: "Blind Navigation System",
      stack: ["Python", "OpenCV", "MediaPipe", "ESP32", "Ultrasonic Sensor"],
      summary:
        "AI-powered navigation aid for visually impaired users combining computer vision with IoT-based obstacle detection.",
      highlights: [
        "Integrated ultrasonic sensors with an ESP32 microcontroller for real-time voice and vibration-based obstacle alerts.",
        "Secured 2nd Prize at a national-level hackathon at Hindustan College, Coimbatore.",
      ],
    },
    {
      title: "Ocean Hazard Reporting & Social Media Analytics",
      stack: ["HTML", "CSS", "JavaScript", "Node.js", "MongoDB", "GPS"],
      summary:
        "Citizen-reporting web application enabling submission of ocean hazard reports with text, images, and GPS location data.",
      highlights: [
        "Developed a Node.js and MongoDB-backed dashboard for authorities to validate reports and visualize hazard data in real time.",
        "Designed real-time data visualization to support hazard monitoring and emergency response coordination.",
      ],
    },
    {
      title: "IoT Hand Gesture Control System",
      stack: ["ESP32", "MediaPipe", "Python", "Computer Vision"],
      summary:
        "Real-time hand-gesture recognition system using MediaPipe for touch-free control of electrical appliances.",
      highlights: [
        "Interfaced a Python-based computer vision pipeline with an ESP32-controlled 4-channel relay for wireless automation.",
        "Enabled gesture-based control across multiple appliances, integrating computer vision with embedded systems design.",
      ],
    },
  ] satisfies Project[],
  achievements: [
    "2nd Prize, National Hackathon — Hindustan College, Coimbatore",
    "1st Place, Symposium — Sri Sai Ram College of Engineering",
    "1st Place, IoT Innovation Project — St. Joseph's Institute of Technology",
    "3rd Place, Symposium — Jeppiaar Institute of Technology",
  ],
  certifications: [
    {
      title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
      issuer: "Oracle",
    },
    {
      title: "Meta Front-End Developer Professional Certificate",
      issuer: "Coursera",
    },
    {
      title: "NPTEL Elite Certificate — Database Management Systems (DBMS)",
      issuer: "NPTEL",
    },
    {
      title: "NPTEL Elite Certificate — Python for Data Science",
      issuer: "NPTEL",
    },
  ] satisfies Certification[],
} as const;

export const ABOUT_HOTSPOTS: RoomHotspot[] = [
  {
    id: "developer",
    label: "Developer",
    eyebrow: "Personal Introduction",
    title: "Rangala Nithin — Engineering Mindset",
    description:
      "Computer Science undergraduate focused on building practical software systems that connect full-stack web engineering, computer vision, and embedded hardware.",
    details: [
      "B.E. Computer Science and Engineering (2024 – 2028)",
      "Three software development internships across IoT R&D and web development",
      "Targeting software engineering and full-stack developer placement roles",
    ],
    position: [-0.25, 1.55, 0.25],
    cameraOffset: [2.8, 2.5, 3.2],
    lookAt: [-0.2, 1.0, 0.1],
  },
  {
    id: "bookshelf",
    label: "Bookshelf",
    eyebrow: "Education & Fundamentals",
    title: "St. Joseph's Institute of Technology, Chennai",
    description:
      "Building a solid computer science foundation in data structures, algorithms, object-oriented programming, and database management systems.",
    details: [
      "Degree: B.E. Computer Science and Engineering (2024 – 2028)",
      "Current CGPA: 7.24 / 10",
      "NPTEL Elite Certifications in DBMS and Python for Data Science",
    ],
    position: [-1.75, 1.85, -1.45],
    cameraOffset: [1.8, 2.7, 2.6],
    lookAt: [-1.6, 1.4, -1.3],
  },
  {
    id: "monitors",
    label: "Monitors",
    eyebrow: "Software Development",
    title: "Full-Stack Web & Application Architecture",
    description:
      "Designing responsive interfaces and backend APIs using React.js, Node.js, HTML5, CSS3, MongoDB, and MySQL.",
    details: [
      "Built an AI-powered Tamil technical education platform and AI resume builder SaaS",
      "Web Development Intern at Novacis Digital Pvt. Ltd. (Dec 2025)",
      "Software Developer Intern at DreamPi Technologies (Jun 2026 – Jul 2026)",
    ],
    position: [-0.15, 1.45, -1.05],
    cameraOffset: [2.2, 2.3, 2.4],
    lookAt: [-0.15, 1.25, -1.0],
  },
  {
    id: "workbench",
    label: "Workbench",
    eyebrow: "IoT & Computer Vision",
    title: "Embedded Systems & Real-Time Vision",
    description:
      "Integrating ESP32 microcontrollers and ultrasonic/hardware sensors with Python, OpenCV, and MediaPipe pipelines.",
    details: [
      "R&D Intern (IoT) at OASYS Cybernetics Pvt. Ltd. on the Smart Timer project",
      "Built Blind Navigation System (2nd Prize, National Hackathon)",
      "Built IoT Hand Gesture Control System with ESP32 4-channel relay",
    ],
    position: [1.55, 1.15, -0.55],
    cameraOffset: [3.6, 2.4, 2.4],
    lookAt: [1.35, 0.95, -0.55],
  },
  {
    id: "laptop",
    label: "Laptop",
    eyebrow: "Applied Projects",
    title: "Rapid Prototyping & Hackathon Delivery",
    description:
      "Translating engineering ideas into working prototypes across national hackathons, college symposiums, and real-time analytics dashboards.",
    details: [
      "Ocean Hazard Reporting & Social Media Analytics (Node.js, MongoDB, GPS)",
      "1st Place at Sri Sai Ram College of Engineering Symposium",
      "1st Place IoT Innovation Project at St. Joseph's Institute of Technology",
    ],
    position: [0.95, 1.12, 0.55],
    cameraOffset: [3.1, 2.3, 2.9],
    lookAt: [0.85, 0.92, 0.45],
  },
];

export const SKILL_HARDWARE_NODES: SkillHardwareNode[] = [
  {
    id: "cpu",
    hardwareName: "CPU Core",
    category: "Programming Languages",
    description:
      "Core multi-paradigm programming languages used across web applications, algorithmic problem solving, and embedded firmware.",
    skills: ["Python", "JavaScript", "C", "Java", "C++"],
    assembledPos: [0, 0.22, 0],
    explodedPos: [0, 0.95, 0],
    focusCamera: [2.3, 2.1, 2.7],
  },
  {
    id: "motherboard",
    hardwareName: "Motherboard",
    category: "Full-Stack Development",
    description:
      "Frontend and backend web technologies forming the structural backbone of modern web applications.",
    skills: ["HTML5", "CSS3", "React.js", "Node.js"],
    assembledPos: [0, 0, 0],
    explodedPos: [0, -0.7, 0],
    focusCamera: [3.8, 2.9, 4.1],
  },
  {
    id: "gpu",
    hardwareName: "GPU Module",
    category: "AI & Computer Vision",
    description:
      "Real-time visual processing pipelines for gesture recognition, obstacle detection, and applied computer vision.",
    skills: ["OpenCV", "MediaPipe"],
    assembledPos: [-0.85, 0.38, 0.65],
    explodedPos: [-2.55, 0.55, 1.05],
    focusCamera: [-0.5, 2.1, 3.8],
  },
  {
    id: "ssd",
    hardwareName: "NVMe SSD",
    category: "Databases",
    description:
      "Relational and document data modeling for analytics dashboards, reporting pipelines, and persistent web services.",
    skills: ["MongoDB", "MySQL", "SQL"],
    assembledPos: [0.85, 0.14, 0.72],
    explodedPos: [1.55, 0.15, 1.45],
    focusCamera: [3.4, 1.6, 3.3],
  },
  {
    id: "ram",
    hardwareName: "RAM Modules",
    category: "CS Fundamentals",
    description:
      "Core computer science concepts supporting efficient software design, problem solving, and system reliability.",
    skills: [
      "Data Structures",
      "Algorithms",
      "OOP",
      "DBMS",
      "Software Development",
    ],
    assembledPos: [0.95, 0.32, -0.35],
    explodedPos: [2.45, 0.85, -0.55],
    focusCamera: [4.0, 2.2, 2.2],
  },
  {
    id: "microcontroller",
    hardwareName: "Microcontroller",
    category: "IoT & Embedded Systems",
    description:
      "Hardware-software integration connecting microcontrollers and physical sensors with real-time software logic.",
    skills: ["ESP32", "Arduino", "Embedded Systems", "Sensor Integration"],
    assembledPos: [-1.05, 0.18, -0.65],
    explodedPos: [-2.4, 0.35, -1.15],
    focusCamera: [-0.8, 2.0, 2.4],
  },
  {
    id: "network",
    hardwareName: "Network Module",
    category: "APIs & Collaboration",
    description:
      "Version control workflows and API testing tools for collaborative engineering and backend service validation.",
    skills: ["Git", "GitHub", "Postman"],
    assembledPos: [-0.25, 0.18, -1.12],
    explodedPos: [-0.25, 0.75, -1.9],
    focusCamera: [2.1, 2.2, 1.8],
  },
  {
    id: "cooling",
    hardwareName: "Developer Terminal & Cooling",
    category: "Development Tools",
    description:
      "Primary IDEs and tooling environments used for full-stack development and microcontroller firmware flashing.",
    skills: ["VS Code", "Arduino IDE"],
    assembledPos: [0, 0.62, 0],
    explodedPos: [0, 2.0, 0],
    focusCamera: [2.5, 3.0, 3.0],
  },
];

export const CAREER_MILESTONES: CareerMilestone[] = [
  {
    id: "education",
    stepNumber: "01",
    organization: "St. Joseph's Institute of Technology, Chennai",
    shortName: "St. Joseph's",
    monogram: "SJ",
    role: "B.E. Computer Science & Engineering",
    period: "2024 – 2028",
    summary:
      "Building a strong engineering foundation in computer science fundamentals, algorithms, databases, and full-stack software development (CGPA: 7.24 / 10).",
    responsibilities: [
      "Core coursework in Data Structures, Algorithms, Object-Oriented Programming, and Database Management Systems.",
      "Earned NPTEL Elite Certificates in DBMS and Python for Data Science.",
      "Built applied hackathon and symposium projects combining computer vision and IoT.",
    ],
    technologies: ["Python", "Java", "C", "C++", "DSA", "DBMS"],
    accentColor: "#00D9FF",
    positionX: -5.6,
    height: 1.15,
  },
  {
    id: "oasys",
    stepNumber: "02",
    organization: "OASYS Cybernetics Pvt. Ltd.",
    shortName: "OASYS Cybernetics",
    monogram: "OC",
    role: "Research & Development Intern (IoT)",
    period: "Jun 2025",
    summary:
      "First industry R&D internship working on embedded systems, microcontroller prototyping, and real-time sensor integration.",
    responsibilities: [
      'Contributed to the R&D team\'s "Smart Timer" project, working on embedded systems and microcontroller-based prototyping.',
      "Assisted with sensor integration and prototype development for real-time IoT applications.",
    ],
    technologies: ["Embedded Systems", "Microcontrollers", "Sensor Integration", "IoT"],
    accentColor: "#10B981",
    positionX: -2.8,
    height: 1.85,
  },
  {
    id: "novacis",
    stepNumber: "03",
    organization: "Novacis Digital Pvt. Ltd.",
    shortName: "Novacis Digital",
    monogram: "ND",
    role: "Web Development Intern",
    period: "Dec 2025",
    summary:
      "Frontend engineering internship focused on building responsive web interfaces and translating design specifications into functional UI components.",
    responsibilities: [
      "Developed responsive user interfaces using HTML and CSS as part of ongoing frontend development tasks.",
      "Collaborated with the development team on web development tasks, translating design requirements into functional UI components.",
    ],
    technologies: ["HTML5", "CSS3", "Responsive UI", "Frontend Collaboration"],
    accentColor: "#8B5CF6",
    positionX: 0,
    height: 2.65,
  },
  {
    id: "dreampi",
    stepNumber: "04",
    organization: "DreamPi Technologies (Draxel Product Innovations)",
    shortName: "DreamPi Tech",
    monogram: "DP",
    role: "Software Developer Intern",
    period: "Jun 2026 – Jul 2026",
    summary:
      "Software engineering internship supporting product development cycles, feature implementation, and structured testing and validation.",
    responsibilities: [
      "Contributed to ongoing product development initiatives as part of the engineering team, supporting feature implementation across development cycles.",
      "Assisted with testing and validation tasks, following established software engineering practices to maintain code quality.",
    ],
    technologies: ["Software Engineering", "Feature Implementation", "Testing & Validation"],
    accentColor: "#3B82F6",
    positionX: 2.8,
    height: 3.55,
  },
  {
    id: "future",
    stepNumber: "05",
    organization: "Target Career Direction",
    shortName: "Future Direction",
    monogram: "NEXT",
    role: "Software & Intelligent Systems Engineer",
    period: "Aspiration · 2028+",
    summary:
      "Career aspiration (not an existing employment position): contributing to production engineering teams building scalable full-stack, computer vision, and intelligent hardware systems.",
    responsibilities: [
      "Deliver reliable, maintainable full-stack web applications and backend services.",
      "Bridge applied AI/computer vision pipelines with real-world software and hardware systems.",
      "Continue growing through collaborative product engineering and continuous learning.",
    ],
    technologies: ["Full-Stack Systems", "React.js", "Node.js", "Python", "Computer Vision"],
    accentColor: "#F59E0B",
    isAspiration: true,
    positionX: 5.6,
    height: 4.55,
  },
];

export const PROJECT_WORLDS: ProjectWorldMeta[] = [
  {
    id: "navigation",
    shortTitle: "Blind Navigation",
    title: "Blind Navigation System",
    worldName: "Intelligent City · Navigation Simulation",
    problem:
      "Visually impaired pedestrians face safety challenges navigating urban pathways with unexpected stationary or moving obstacles.",
    solution:
      "Designed an AI-powered navigation aid combining computer vision (Python, OpenCV, MediaPipe) with IoT-based ultrasonic obstacle detection on an ESP32 microcontroller to deliver real-time voice and vibration alerts.",
    stack: ["Python", "OpenCV", "MediaPipe", "ESP32", "Ultrasonic Sensor"],
    documentedFeatures: [
      "Combined computer vision pipeline with IoT-based obstacle detection.",
      "Integrated ultrasonic sensors with an ESP32 microcontroller for real-time voice and vibration-based obstacle alerts.",
      "Designed as an assistive wearable/portable navigation aid for visually impaired users.",
    ],
    award:
      "2nd Prize at a national-level hackathon at Hindustan College, Coimbatore.",
    workflow: [
      {
        label: "Environment Input",
        detail: "Camera frame & ultrasonic sensor echo capture",
      },
      {
        label: "Sensor & Vision Processing",
        detail: "Python, OpenCV & MediaPipe + ESP32 distance reading",
      },
      {
        label: "Obstacle Detection",
        detail: "Identify nearby hazards along the walking path",
      },
      {
        label: "Assistive Alert",
        detail: "Real-time voice & vibration feedback to the user",
      },
    ],
    limitationNote:
      "Illustrative portfolio simulation: demonstrates the documented obstacle-detection and alert concept; no live camera inference or physical ultrasonic hardware is connected in the browser.",
    githubProfileUrl: "https://github.com/rangala-nithin15",
    accentColor: "#00D9FF",
  },
  {
    id: "ocean",
    shortTitle: "Ocean Hazard",
    title: "Ocean Hazard Reporting & Social Media Analytics",
    worldName: "Coastal World · Citizen Reporting Simulation",
    problem:
      "Coastal authorities need timely, location-tagged hazard reports from citizens to monitor ocean incidents and coordinate emergency responses.",
    solution:
      "Built a citizen-reporting web application enabling users to submit ocean hazard reports with text, images, and GPS location data, backed by a Node.js and MongoDB dashboard for authorities to validate and visualize reports in real time.",
    stack: ["HTML", "CSS", "JavaScript", "Node.js", "MongoDB", "GPS"],
    documentedFeatures: [
      "Citizen-reporting web interface supporting text, images, and GPS location data.",
      "Node.js and MongoDB-backed authority dashboard to validate reports and visualize hazard data in real time.",
      "Real-time data visualization supporting hazard monitoring and emergency response coordination.",
    ],
    workflow: [
      {
        label: "Citizen Report",
        detail: "Text, image & GPS location submitted via web app",
      },
      {
        label: "Application Interface",
        detail: "HTML, CSS & JavaScript client validation",
      },
      {
        label: "Backend Processing",
        detail: "Node.js API routes & report ingestion",
      },
      {
        label: "Database",
        detail: "MongoDB persistence for hazard records",
      },
      {
        label: "Authority Dashboard",
        detail: "Report validation & real-time map visualization",
      },
    ],
    limitationNote:
      "Demonstration simulation: all submitted reports and authority dashboard counts are local session state. Specific social media analytics algorithms/APIs are not detailed in the resume and are not fabricated here.",
    githubProfileUrl: "https://github.com/rangala-nithin15",
    accentColor: "#38BDF8",
  },
  {
    id: "smarthome",
    shortTitle: "IoT Hand Gesture",
    title: "IoT Hand Gesture Control System",
    worldName: "Smart Home · Gesture Automation Simulation",
    problem:
      "Conventional wall switches require physical contact, limiting touch-free and accessible control of everyday electrical appliances.",
    solution:
      "Developed a real-time hand-gesture recognition system using Python and MediaPipe, interfaced with an ESP32-controlled 4-channel relay for wireless automation across multiple electrical appliances.",
    stack: ["ESP32", "MediaPipe", "Python", "Computer Vision"],
    documentedFeatures: [
      "Real-time hand-gesture recognition using MediaPipe for touch-free appliance control.",
      "Interfaced Python computer vision pipeline with an ESP32-controlled 4-channel relay.",
      "Wireless automation across multiple electrical appliances.",
    ],
    workflow: [
      {
        label: "Hand Gesture",
        detail: "User performs hand gesture in view of camera",
      },
      {
        label: "MediaPipe Processing",
        detail: "Python CV pipeline extracts 21 hand landmarks",
      },
      {
        label: "Command Generation",
        detail: "Gesture mapped to target relay channel state",
      },
      {
        label: "ESP32",
        detail: "Microcontroller receives wireless command",
      },
      {
        label: "4-Channel Relay",
        detail: "Switches corresponding electrical circuit",
      },
      {
        label: "Appliance",
        detail: "Light, fan, or appliance changes ON/OFF state",
      },
    ],
    limitationNote:
      "Illustrative demo mappings: exact gesture-to-channel mappings and wireless transport protocol (beyond wireless ESP32 automation) are not specified in the resume. No webcam or physical relay hardware is required.",
    githubProfileUrl: "https://github.com/rangala-nithin15",
    accentColor: "#10B981",
  },
];

export const ACHIEVEMENT_ITEMS: AchievementItem[] = [
  {
    id: "sai-ram-symposium",
    title: "1st Place — Symposium",
    event: "Technical Symposium",
    position: "1st Place",
    institution: "Sri Sai Ram College of Engineering",
    description:
      "Secured 1st Place at the inter-collegiate technical symposium hosted by Sri Sai Ram College of Engineering.",
    trophyType: "gold-cup",
    accentColor: "#E5B84B",
    positionX: -3.9,
  },
  {
    id: "hindustan-hackathon",
    title: "2nd Prize — National Hackathon",
    event: "National-Level Hackathon",
    position: "2nd Prize",
    institution: "Hindustan College, Coimbatore",
    description:
      "Secured 2nd Prize at a national-level hackathon for designing an AI-powered navigation aid for visually impaired users combining computer vision with ESP32 ultrasonic obstacle detection.",
    relatedProject: "Blind Navigation System",
    trophyType: "silver-cup",
    accentColor: "#D8DFE8",
    positionX: -1.3,
  },
  {
    id: "sjit-iot",
    title: "1st Place — IoT Innovation Project",
    event: "IoT Innovation Project",
    position: "1st Place",
    institution: "St. Joseph's Institute of Technology",
    description:
      "Awarded 1st Place for IoT Innovation Project at St. Joseph's Institute of Technology, Chennai.",
    trophyType: "innovation-crystal",
    accentColor: "#00D9FF",
    positionX: 1.3,
  },
  {
    id: "jeppiaar-symposium",
    title: "3rd Place — Symposium",
    event: "Technical Symposium",
    position: "3rd Place",
    institution: "Jeppiaar Institute of Technology",
    description:
      "Secured 3rd Place at the technical symposium hosted by Jeppiaar Institute of Technology.",
    trophyType: "bronze-cup",
    accentColor: "#CD7F32",
    positionX: 3.9,
  },
];

export const CERTIFICATION_ITEMS: CertificationItem[] = [
  {
    id: "oracle-ai",
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    issuer: "Oracle",
    date: "2025 (from certification title)",
    imageAvailable: false,
    subjectArea: "AI Foundations & Cloud Concepts",
    skills: ["AI Foundations", "Cloud Concepts"],
    accentColor: "#00D9FF",
    positionX: -4.2,
  },
  {
    id: "meta-frontend",
    title: "Meta Front-End Developer Professional Certificate",
    issuer: "Coursera",
    imageAvailable: false,
    subjectArea: "Front-End Web Development",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js"],
    accentColor: "#38BDF8",
    positionX: -1.4,
  },
  {
    id: "nptel-dbms",
    title: "NPTEL Elite Certificate — Database Management Systems (DBMS)",
    issuer: "NPTEL",
    imageAvailable: false,
    subjectArea: "Database Management Systems",
    skills: ["DBMS", "SQL", "MySQL"],
    accentColor: "#10B981",
    positionX: 1.4,
  },
  {
    id: "nptel-python",
    title: "NPTEL Elite Certificate — Python for Data Science",
    issuer: "NPTEL",
    imageAvailable: false,
    subjectArea: "Python & Data Science",
    skills: ["Python", "Data Science Foundations"],
    accentColor: "#8B5CF6",
    positionX: 4.2,
  },
];

export const CONTACT_CHANNELS: ContactChannelItem[] = [
  {
    id: "github",
    label: "GitHub",
    subtitle: "github.com/rangala-nithin15",
    description:
      "Explore public source repositories, full-stack web builds, and embedded/computer vision code.",
    actionLabel: "Open GitHub Profile",
    href: "https://github.com/rangala-nithin15",
    accentColor: "#00D9FF",
    positionX: -2.1,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    subtitle: "linkedin.com/in/rangala-nithin",
    description:
      "Connect professionally regarding software engineering internships, entry-level roles, and collaborations.",
    actionLabel: "Open LinkedIn Profile",
    href: "https://linkedin.com/in/rangala-nithin",
    accentColor: "#38BDF8",
    positionX: -0.7,
  },
  {
    id: "quickview",
    label: "Recruiter Quick-View",
    subtitle: "Structured Resume Overview",
    description:
      "Inspect verified education, internships, projects, skills, achievements, and certifications in a single accessible drawer.",
    actionLabel: "Open Recruiter Quick-View",
    accentColor: "#10B981",
    positionX: 0.7,
  },
  {
    id: "resume",
    label: "Resume Status",
    subtitle: "Public PDF Policy",
    description:
      "View the current public resume availability notice (private contact details and raw PDF are withheld for privacy).",
    actionLabel: "View Resume Notice",
    accentColor: "#F59E0B",
    positionX: 2.1,
  },
];
