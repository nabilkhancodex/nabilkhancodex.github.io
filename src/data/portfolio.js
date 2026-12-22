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
  FaPencilRuler,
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
  FaPlug,
  FaLanguage,
  FaMicrochip,
  FaServer,
  FaExchangeAlt,
  FaSpider,
  FaGlobe,
  FaFileExport,
  FaStream,
  FaRandom,
  FaBroom,
  FaCheckCircle,
  FaUsers,
  FaLightbulb,
  FaVial,
  FaSyncAlt,
  FaInfinity,
  FaRoute,
} from "react-icons/fa";
import { SiFlask, SiMysql, SiFigma, SiClaude, SiCursor, SiSelenium, SiJson } from "react-icons/si";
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
  resume: "Nabil_khan_resume.pdf", // file in /public
  email: "nabil.khan.personal.2003@gmail.com",
  phone: "+91 83105 97336", // leave empty ("") to hide it
  location: "Bengaluru, Karnataka, India",
  github: "https://github.com/nabilkhancodex",
  linkedin: "https://www.linkedin.com/in/nabil-khan-b013a8262",
};

/* ---------- Tech pills shown at the bottom of the hero ---------- */
export const heroTech = [
  { icon: FaPython, name: "Python" },
  { icon: FaBrain, name: "LLMs" },
  { icon: FaMagic, name: "Generative AI" },
  { icon: FaRobot, name: "AI Agents" },
  { icon: FaComments, name: "Prompt Engineering" },
  { icon: FaServer, name: "REST APIs" },
  { icon: SiSelenium, name: "Selenium" },
  { icon: SiFigma, name: "Figma" },
  { icon: SiClaude, name: "Claude" },
  { icon: SiCursor, name: "Cursor" },
];

/* ---------- About section ---------- */
export const about = {
  icon: FaRobot,
  title: "Junior Forward Deployed Engineer",
  paragraphs: [
    "I bring 2+ years of experience across AI workflow automation, data engineering and UI/UX design, backed by a BE in Artificial Intelligence and Machine Learning.",
    "I've progressed through 3 roles at Progton Software on SmartLedger.ai, an AI-powered financial automation platform. Today I build and deploy AI-driven workflows, LLM integrations and agentic automation using Python, REST APIs, LLM APIs and prompt engineering.",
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
    title: "AI & LLMs",
    items: [
      { icon: FaMagic, name: "Generative AI" },
      { icon: FaBrain, name: "Large Language Models (LLMs)" },
      { icon: SiClaude, name: "Claude (Anthropic LLM)" },
      { icon: FaPlug, name: "LLM API Integration" },
      { icon: FaComments, name: "Prompt Engineering" },
      { icon: FaRobot, name: "AI Agents" },
      { icon: FaCogs, name: "Agentic Workflows" },
      { icon: FaLanguage, name: "Natural Language Processing (NLP)" },
      { icon: FaMicrochip, name: "Machine Learning" },
    ],
  },
  {
    title: "Backend & Web",
    items: [
      { icon: FaPython, name: "Python" },
      { icon: SiFlask, name: "Flask" },
      { icon: FaServer, name: "REST APIs" },
      { icon: FaExchangeAlt, name: "API Integration" },
      { icon: SiJson, name: "JSON" },
      { icon: FaDatabase, name: "SQL" },
      { icon: FaHtml5, name: "HTML" },
      { icon: FaCss3Alt, name: "CSS" },
    ],
  },
  {
    title: "Data Engineering",
    items: [
      { icon: FaSpider, name: "Web Scraping" },
      { icon: FaPython, name: "BeautifulSoup" },
      { icon: FaGlobe, name: "Requests" },
      { icon: SiSelenium, name: "Selenium WebDriver" },
      { icon: FaFileExport, name: "Data Extraction" },
      { icon: FaStream, name: "Data Pipelines" },
      { icon: FaRandom, name: "ETL" },
      { icon: FaBroom, name: "Data Cleaning" },
      { icon: FaSyncAlt, name: "Data Transformation" },
      { icon: FaCheckCircle, name: "Data Validation" },
      { icon: SiMysql, name: "MySQL" },
      { icon: FaFileExcel, name: "Microsoft Excel" },
    ],
  },
  {
    title: "Solution Engineering",
    items: [
      { icon: FaClipboardList, name: "Requirements Analysis" },
      { icon: FaUsers, name: "Stakeholder Management" },
      { icon: FaLightbulb, name: "Solution Design" },
      { icon: FaSitemap, name: "Workflow Design" },
      { icon: FaProjectDiagram, name: "Business Process Mapping" },
      { icon: FaLayerGroup, name: "Process Automation" },
      { icon: FaFileAlt, name: "Technical Documentation" },
      { icon: FaVial, name: "Functional Testing" },
      { icon: FaSyncAlt, name: "Agile/Scrum" },
      { icon: FaInfinity, name: "SDLC" },
    ],
  },
  {
    title: "Developer Tools",
    items: [
      { icon: FaGitAlt, name: "Git" },
      { icon: FaGithub, name: "GitHub" },
      { icon: VscVscode, name: "VS Code" },
      { icon: SiCursor, name: "Cursor" },
    ],
  },
  {
    title: "UI/UX & Prototyping",
    items: [
      { icon: SiFigma, name: "Figma" },
      { icon: FaPencilRuler, name: "Adobe XD" },
      { icon: FaVectorSquare, name: "Wireframing" },
      { icon: FaRoute, name: "User Flows" },
      { icon: FaObjectGroup, name: "Interactive Prototyping" },
      { icon: FaMobileAlt, name: "Responsive Design" },
    ],
  },
];

/* ---------- Experience (timeline, newest first) ----------
   Wrap words in **double stars** to show them in bold white.
   product (optional): the product you worked on, shown as a branded badge
   with its logo (an image in /public). */
const smartLedger = { name: "SmartLedger.ai", logo: "projects/smartledger-logo.svg" };

export const experience = [
  {
    title: "Junior Forward Deployed Engineer",
    company: "Progton Software Private Limited, Bengaluru",
    duration: "Aug 2026 – Present",
    product: smartLedger,
    tags: ["LLM Integration", "Prompt Engineering", "Workflow Automation", "Claude", "Cursor"],
    points: [
      "Coordinated with stakeholders to gather and analyze **business requirements**, translating them into **technical specifications, workflow designs and SmartLedger.ai features** across **3 teams** (product, engineering, design).",
      "Built and deployed **AI-driven product features** through **LLM integration and prompt engineering**, automating financial and business processes on the platform.",
      "Accelerated implementation using **Claude** (Anthropic's large language model) and **Cursor** (code editor/IDE), iterating on workflow logic and improving team delivery speed.",
      "Authored **product and technical documentation**, ran **end-to-end workflow validation** (functional testing) and contributed to continuous application improvements.",
    ],
  },
  {
    title: "UI/UX Designer",
    company: "Progton Software Private Limited, Bengaluru",
    duration: "Dec 2025 – Jul 2026",
    product: smartLedger,
    tags: ["Figma", "Wireframing", "User Flows", "Design System", "Web & Mobile"],
    points: [
      "Designed **SmartLedger.ai** interfaces for **2 platforms (web and mobile)** in Figma: **wireframes, user flows and high-fidelity UI**.",
      "Partnered with developers during **design hand-off** for accurate implementation on web and mobile.",
      "Maintained a consistent **design system** (brand guidelines, typography and color palettes) across digital assets.",
    ],
  },
  {
    title: "Data Extraction Engineer",
    company: "Progton Software Private Limited, Bengaluru",
    duration: "Nov 2024 – Dec 2025",
    tags: ["Python", "BeautifulSoup", "Requests", "Selenium", "Flask", "ETL"],
    points: [
      "Built and deployed Python **web scraping tools** using **BeautifulSoup, Requests, Selenium and Flask** to extract structured data from dynamic websites.",
      "Automated **Selenium WebDriver** flows to scrape **JavaScript-rendered pages**, replacing manual data collection.",
      "Implemented **data cleaning, validation and transformation (ETL)** steps that converted raw scraped data into **analysis-ready datasets** for downstream product and analytics use.",
      "Aligned data deliverables with product requirements through **Agile sprint reviews**.",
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
      "An AI-powered financial automation platform for accounting, where I've worked across 3 roles at Progton Software. As a Junior Forward Deployed Engineer, I build and deploy AI-driven features through LLM integration and prompt engineering, turning business requirements into technical workflows that automate financial and business processes.",
      "Before that, as a UI/UX Designer, I designed its web and mobile interfaces in Figma, from wireframes and user flows to high-fidelity UI, and partnered with developers during hand-off to implement them accurately.",
    ],
    image: "",
    tech: [
      { name: "LLM Integration", icon: FaPlug },
      { name: "Prompt Engineering", icon: FaComments },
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
      "Cleared the NCC 'B' (2023) and 'C' (2024) Certificate Examinations under the National Cadet Corps, demonstrating discipline and leadership.",
  },
];

/* ---------- Certifications (shown under Achievements) ---------- */
export const certifications = [
  { icon: FaLanguage, name: "Introduction to Natural Language Processing (NLP)", issuer: "Great Learning" },
  { icon: SiFigma, name: "Introduction to Figma", issuer: "Simplilearn" },
  { icon: FaDatabase, name: "SQL Tutorials for Beginners", issuer: "CodeWithHarry" },
  { icon: FaNetworkWired, name: "Network Addressing and Basic Troubleshooting", issuer: "Cisco" },
];

/* ---------- Education (timeline) ---------- */
export const education = [
  {
    degree: "Bachelor of Engineering (BE)",
    specialization: "Artificial Intelligence and Machine Learning",
    institute: "New Horizon College of Engineering",
    location: "Bengaluru, Karnataka",
    duration: "2021 – 2025",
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
