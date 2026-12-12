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
      "The original resume PDF contains private contact information and is not publicly hosted in Phase 1. You can inspect all verified academic, internship, project, and certification details directly via Recruiter Quick-View, or connect via LinkedIn and GitHub.",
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
