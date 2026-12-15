/* =====================================================================
   PORTFOLIO CONTENT: edit this file to update the site.
   Every section of the page reads from here.

   Images and your resume go in the /public folder, then reference them
   by file name below (e.g. photo: "profile.jpg").
   Icons come from react-icons. Browse them at https://react-icons.github.io/react-icons
   ===================================================================== */

import {
  FaHtml5,
  FaCss3Alt,
  FaPython,
  FaGitAlt,
  FaGithub,
  FaRobot,
  FaBrain,
  FaMagic,
  FaComments,
  FaCogs,
  FaLayerGroup,
  FaSitemap,
  FaClipboardList,
  FaProjectDiagram,
  FaFileAlt,
  FaDatabase,
  FaFileExcel,
  FaTable,
  FaTerminal,
  FaCode,
  FaPencilRuler,
  FaPalette,
  FaVectorSquare,
  FaObjectGroup,
  FaMobileAlt,
  FaBriefcase,
  FaAward,
  FaGraduationCap,
  FaTrophy,
  FaMicrophone,
  FaMedal,
  FaNetworkWired,
  FaChartLine,
  FaEye,
  FaTrain,
} from "react-icons/fa";
import { SiFlask, SiOpencv, SiMysql, SiFigma, SiClaude, SiCursor } from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

/* ---------- Basic info (used in navbar, hero, contact, footer) ---------- */
export const personal = {
  name: "Nabil Khan",
  role: "Junior Forward Deployed Engineer",
  navTagline: "", // small text under your name in the navbar ("" hides it)
  greeting: "👋 Hello, I'm",
  openToWork: true, // shows the green "Open To Work" badge in the hero
  bio: ["I turn business ideas into smart, AI-powered workflows."], // text under your photo
  bioHighlight: "Simple solutions. Real-world impact.", // shown below the bio in the gradient color ("" to hide)
  photo: "profile.png", // file in /public. Empty ("") = initials avatar
  photoCutout: true, // true for a transparent-background photo (pops out of the circle); false for a normal photo
  resume: "resume.pdf", // file in /public
  email: "nabil.khan.personal.2003@gmail.com",
  phone: "+91 83105 97336", // leave empty ("") to hide it
  location: "Bengaluru, Karnataka, India",
  github: "https://github.com/nabilkhancodex",
  linkedin: "https://www.linkedin.com/in/nabil-khan-b013a8262",
};

/* ---------- Tech pills shown at the bottom of the hero ---------- */
export const heroTech = [
  { icon: FaPython, name: "Python" },
  { icon: FaMagic, name: "Generative AI" },
  { icon: FaComments, name: "Prompt Engineering" },
  { icon: FaBrain, name: "LLMs" },
  { icon: SiFlask, name: "Flask" },
  { icon: SiOpencv, name: "OpenCV" },
  { icon: SiMysql, name: "MySQL" },
  { icon: SiFigma, name: "Figma" },
  { icon: SiClaude, name: "Claude" },
  { icon: SiCursor, name: "Cursor" },
];

/* ---------- About section ---------- */
export const about = {
  icon: FaRobot,
  title: "Junior Forward Deployed Engineer",
  paragraphs: [
    "I'm a technology professional with 1–2 years of experience designing structured workflows for AI-driven applications, including SmartLedger.ai, an AI-powered financial automation platform.",
    "I turn business requirements into practical product workflows, and I love exploring emerging AI technologies to solve real-world problems.",
  ],
  // The 4 small cards on the right
  highlights: [
    // text = plain line(s), items = bulleted list, link = small link at the bottom
    {
      icon: FaBriefcase,
      title: "Experience",
      text: "At Progton Software",
      items: ["Junior Forward Deployed Engineer", "UI/UX Designer", "Data Extraction Engineer"],
      link: { href: "#experience", label: "View experience" },
    },
    {
      icon: FaAward,
      title: "Achievements",
      items: ["Quantum X 2024 Finalist", "NCC 'C' Certificate", "AI in Healthcare Talk"],
      link: { href: "#achievements", label: "View achievements" },
    },
    {
      icon: FaGraduationCap,
      title: "Education",
      items: ["B.E. in AI & ML", "New Horizon College", "2021 – 2025"],
      link: { href: "#education", label: "View education" },
    },
    {
      icon: FaProjectDiagram,
      title: "Projects",
      items: ["SmartLedger.ai", "YOLO Image Recognition", "Railway Crack Detection"],
      link: { href: "#projects", label: "View projects" },
    },
  ],
};

/* ---------- Skills (each group becomes a card) ---------- */
export const skills = [
  {
    title: "AI & Generative AI",
    items: [
      { icon: FaMagic, name: "Generative AI" },
      { icon: FaComments, name: "Prompt Engineering" },
      { icon: FaRobot, name: "AI-Assisted Development" },
      { icon: FaBrain, name: "LLM Concepts" },
      { icon: FaCogs, name: "AI Workflow Automation" },
      { icon: FaEye, name: "Computer Vision" },
    ],
  },
  {
    title: "Programming & Development",
    items: [
      { icon: FaPython, name: "Python" },
      { icon: FaHtml5, name: "HTML" },
      { icon: FaCss3Alt, name: "CSS" },
      { icon: FaDatabase, name: "SQL" },
      { icon: SiFlask, name: "Flask" },
      { icon: FaGitAlt, name: "Git" },
      { icon: FaGithub, name: "GitHub" },
      { icon: VscVscode, name: "VS Code" },
    ],
  },
  {
    title: "Product & Workflow Engineering",
    items: [
      { icon: FaSitemap, name: "Workflow Design" },
      { icon: FaLayerGroup, name: "Process Automation" },
      { icon: FaClipboardList, name: "Requirement Analysis" },
      { icon: FaProjectDiagram, name: "Business Process Mapping" },
      { icon: FaFileAlt, name: "Technical Documentation" },
    ],
  },
  {
    title: "Database & Data",
    items: [
      { icon: SiMysql, name: "MySQL" },
      { icon: FaDatabase, name: "SQL" },
      { icon: FaFileExcel, name: "Microsoft Excel" },
      { icon: FaTable, name: "Data Handling" },
    ],
  },
  {
    title: "AI Development Tools",
    items: [
      { icon: SiClaude, name: "Claude" },
      { icon: SiCursor, name: "Cursor" },
      { icon: FaTerminal, name: "AI Coding Assistants" },
      { icon: FaCode, name: "AI Dev Workflows" },
    ],
  },
  {
    title: "UI/UX & Prototyping",
    items: [
      { icon: SiFigma, name: "Figma" },
      { icon: FaPencilRuler, name: "Adobe XD" },
      { icon: FaPalette, name: "Canva" },
      { icon: FaVectorSquare, name: "Wireframing" },
      { icon: FaObjectGroup, name: "Interactive Prototyping" },
      { icon: FaMobileAlt, name: "Responsive Design" },
    ],
  },
];

/* ---------- Experience (timeline, newest first) ----------
   Wrap words in **double stars** to show them in bold white. */
export const experience = [
  {
    title: "Junior Forward Deployed Engineer",
    company: "Progton Software Private Limited, Bengaluru",
    duration: "Aug 2026 – Present",
    tags: ["Generative AI", "Workflow Automation", "AI Coding Assistants", "SmartLedger.ai"],
    points: [
      "Gathered **business requirements** from stakeholders and translated them into **technical workflows and working features**, collaborating with product, engineering and design teams.",
      "Developed **AI-driven product features** using **LLM integration and prompt engineering** to automate financial and business processes.",
      "Used **AI coding assistants (Claude, Cursor)** to speed up implementation, refine workflows, and support team efficiency.",
      "Wrote **product and technical documentation**, ran **workflow validation**, and supported continuous application improvements.",
    ],
  },
  {
    title: "UI/UX Designer",
    company: "Progton Software Private Limited, Bengaluru",
    duration: "Dec 2025 – Jul 2026",
    tags: ["Figma", "Wireframing", "User Flows", "Mobile UI"],
    points: [
      "Developed **web and mobile app interfaces** for **SmartLedger.ai** in Figma, including **wireframes, user flows and high-fidelity UI designs**.",
      "Collaborated with developers to implement designs accurately across **web and mobile** platforms.",
      "Maintained visual consistency across digital assets with company **branding, typography and colour systems**.",
    ],
  },
  {
    title: "Data Extraction Engineer",
    company: "Progton Software Private Limited, Bengaluru",
    duration: "Nov 2024 – Dec 2025",
    tags: ["Python", "BeautifulSoup", "Requests", "Selenium", "Flask"],
    points: [
      "Developed and deployed Python **web scraping tools** using **BeautifulSoup, Requests, Selenium and Flask** to extract structured data from dynamic websites.",
      "Automated **Selenium browser interactions** to capture data from **JavaScript-rendered pages**, replacing manual data collection.",
      "Cleaned, validated and transformed raw data into **analysis-ready datasets** for downstream product and analytics use.",
      "Participated in **Agile sprint reviews** to align data deliverables with product requirements.",
    ],
  },
];

/* ---------- Projects ----------
   The first project with featured: true gets the big "Featured Project" card.
   image: a screenshot in /public (e.g. "projects/app.png"). Empty = placeholder art
          using `logo` (an image in /public) if set, otherwise `icon`.
   tech: strings, or { name, icon } to show an icon.
   github: a link to the repo, true to show the button without a link (for now),
           or "" to hide it.
   live: a link to the live demo ("" hides the button). */
export const projects = [
  {
    featured: true,
    title: "SmartLedger.ai",
    icon: FaChartLine,
    logo: "projects/smartledger-logo.svg",
    description: [
      "An AI-powered financial automation platform for accounting. I led the design and development of its structured workflows, translating business requirements into technical workflows and AI-driven features that automate financial and business processes.",
      "I also designed its web application screens and mobile app interfaces, from wireframes and user flows to high-fidelity UI in Figma, and worked with developers to implement them accurately across web and mobile.",
    ],
    image: "",
    tech: [
      { name: "Generative AI", icon: FaMagic },
      { name: "Workflow Automation", icon: FaCogs },
      { name: "Figma", icon: SiFigma },
      { name: "Claude", icon: SiClaude },
      { name: "Cursor", icon: SiCursor },
    ],
    github: "",
    live: "",
  },
  {
    title: "Image Recognition System (YOLOv5)",
    icon: FaEye,
    description:
      "A real-time image recognition system built with the YOLO algorithm. I handled data labelling, image preprocessing and model implementation in Python, and evaluated detection accuracy using mean Average Precision (mAP).",
    image: "projects/yolov5-detection.jpg",
    tech: [{ name: "Python", icon: FaPython }, "YOLOv5", "Deep Learning", "Computer Vision"],
    github: "https://github.com/nabilkhancodex/yolov5-object-detection",
    live: "",
  },
  {
    title: "Railway Track Crack Detection",
    icon: FaTrain,
    description:
      "A fault detection system that finds cracks and structural issues in railway track images. Built with Python and OpenCV, it preprocesses images, converts them to grayscale and applies edge detection for automated visual inspection and improved railway safety.",
    image: "projects/railway-crack-detection.jpg",
    tech: [{ name: "Python", icon: FaPython }, "OpenCV", "Edge Detection", "Image Processing"],
    github: "https://github.com/nabilkhancodex/railway-track-crack-detection",
    live: "",
  },
];

/* ---------- Achievements ---------- */
export const achievements = [
  {
    icon: FaTrophy,
    title: "Quantum X 2024 Finalist",
    description:
      "Finalist at the Quantum X 2024 Hackathon, a 24-hour challenge solving real-time machine learning problems.",
  },
  {
    icon: FaMicrophone,
    title: "AI in Healthcare",
    description: "Presented research on 'AI in Healthcare' at the Student Tech Symposium 2024.",
  },
  {
    icon: FaMedal,
    title: "NCC 'B' & 'C' Certificates",
    description:
      "Completed the NCC 'B' (2023) and 'C' (2024) Certificate Examinations under the National Cadet Corps, demonstrating discipline, leadership and physical endurance.",
  },
];

/* ---------- Certifications (shown under Achievements) ---------- */
export const certifications = [
  { icon: FaNetworkWired, name: "Network Addressing and Basic Troubleshooting", issuer: "Cisco" },
  { icon: FaDatabase, name: "SQL Tutorials for Beginners", issuer: "CodeWithHarry" },
  { icon: FaBrain, name: "Introduction to Natural Language Processing", issuer: "Great Learning" },
  { icon: SiFigma, name: "Introduction to Figma Course", issuer: "Simplilearn" },
];

/* ---------- Education (timeline) ---------- */
export const education = [
  {
    degree: "Bachelor of Engineering (BE)",
    specialization: "Artificial Intelligence and Machine Learning",
    institute: "New Horizon College of Engineering",
    location: "Bengaluru, Karnataka",
    duration: "2021 – 2025",
    score: "CGPA: 7.44 / 10",
  },
];

/* ---------- Contact & footer text ---------- */
export const contact = {
  intro:
    "Whether you have an opportunity, a project idea or just want to connect about AI and workflow automation, I'd love to hear from you.",
};

export const footer = {
  tagline:
    "Passionate about exploring emerging AI technologies, building intelligent solutions and solving real-world business challenges through technology.",
};

/* ---------- Navbar links (must match section ids) ---------- */
export const navLinks = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Experience", id: "experience" },
  { name: "Projects", id: "projects" },
  { name: "Contact", id: "contact" },
];
