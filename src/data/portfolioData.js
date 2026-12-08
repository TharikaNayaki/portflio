// Centralized portfolio configuration — edit placeholders with your real links and achievements.

export const PROFILE = {
  name: "Tharika Nayaki",
  initials: "TN",
  degree: "B.E. CSE (AI & ML)",
  college: "Sri Eshwar College of Engineering",
  roles: ["AI & ML Enthusiast", "Full-Stack Developer", "Problem Solver"],
  tagline:
    "Building intelligent, scalable web applications and machine learning solutions with clean engineering and user-focused design.",
  aboutParagraphs: [
    "I'm Tharika Nayaki, an undergraduate pursuing a B.E. in Computer Science and Engineering (Artificial Intelligence & Machine Learning) at Sri Eshwar College of Engineering.",
    "I enjoy bridging machine learning with full-stack software engineering—designing responsive frontends, building dependable REST APIs across Node.js and Spring Boot, and exploring practical predictive models.",
  ],
  interests: [
    {
      title: "Applied AI & Machine Learning",
      description:
        "Exploring supervised learning, feature engineering, and predictive modeling workflows in Python.",
    },
    {
      title: "Full-Stack Web Architecture",
      description:
        "Crafting modern React interfaces backed by Express, Spring Boot, MySQL, and MongoDB.",
    },
    {
      title: "Data Structures & Problem Solving",
      description:
        "Strengthening algorithmic thinking and clean code practices across Python, Java, and C++.",
    },
  ],
  // Editable placeholders — replace with your actual contact details & profile URLs
  socials: {
    email: "your.email@example.com",
    linkedin: "https://linkedin.com/in/your-profile",
    github: "https://github.com/your-username",
    isPlaceholder: true,
  },
};

export const SKILL_GROUPS = [
  {
    title: "Programming Languages",
    items: ["Python", "Java", "C++", "JavaScript"],
  },
  {
    title: "Frontend & Backend",
    items: ["React", "Node.js", "Express", "Spring Boot"],
  },
  {
    title: "Databases",
    items: ["MySQL", "MongoDB"],
  },
  {
    title: "Intelligence & Core Focus",
    items: ["AI & ML"],
  },
];

export const PROJECTS = [
  {
    id: "carbnb",
    title: "CARBNB",
    subtitle: "Parking Sharing Platform",
    category: "Full-Stack",
    description:
      "A peer-to-peer parking sharing platform designed to connect space owners with drivers seeking convenient parking availability and booking management.",
    highlights: [
      "Listing discovery, slot availability tracking, and booking workflow",
      "Role-aware flows for parking space hosts and drivers",
    ],
    techStack: ["React", "Node.js", "Express", "MongoDB"],
    repoPlaceholder: "Add GitHub link in portfolioData.js",
  },
  {
    id: "bookmyroom",
    title: "BookMyRoom",
    subtitle: "Room & Stay Reservation System",
    category: "Backend / Full-Stack",
    description:
      "A structured room booking application powered by Spring Boot, engineered for clean RESTful API design, reservation handling, and relational data integrity.",
    highlights: [
      "Spring Boot REST APIs for room search, reservations, and availability checks",
      "Relational schema modeling and persistence with MySQL",
    ],
    techStack: ["Java", "Spring Boot", "MySQL"],
    repoPlaceholder: "Add GitHub link in portfolioData.js",
  },
  {
    id: "amazon-popularity",
    title: "Amazon Popularity Prediction",
    subtitle: "Machine Learning Predictive Model",
    category: "AI & ML",
    description:
      "A machine learning pipeline that analyzes e-commerce product attributes to predict item popularity trends and support data-driven product insights.",
    highlights: [
      "Data preprocessing, feature engineering, and exploratory analysis",
      "Model training and comparative evaluation in Python",
    ],
    techStack: ["Python", "AI & ML", "Data Analysis"],
    repoPlaceholder: "Add GitHub link in portfolioData.js",
  },
  {
    id: "pulseworks-ai",
    title: "PulseWorks AI",
    subtitle: "Intelligent MERN Web Platform",
    category: "AI & ML",
    description:
      "A full-stack MERN application combining modern React interactivity with Express/Node.js services and AI-assisted workflow capabilities.",
    highlights: [
      "Responsive React client paired with modular Express APIs",
      "MongoDB data persistence for user sessions and application workflows",
    ],
    techStack: ["MongoDB", "Express", "React", "Node.js", "AI & ML"],
    repoPlaceholder: "Add GitHub link in portfolioData.js",
  },
];

// Editable placeholders — replace with your verified certifications, symposiums, hackathons & papers
export const ACHIEVEMENTS_PLACEHOLDERS = [
  {
    type: "Certification (Placeholder)",
    title: "[Add Certification Title — e.g., Machine Learning / Full-Stack]",
    organization: "[Issuing Organization · Year]",
    description:
      "Editable placeholder: replace with your verified course certification and credential link.",
  },
  {
    type: "Hackathon (Placeholder)",
    title: "[Add Hackathon Name]",
    organization: "[Host Institution / Organization · Year]",
    description:
      "Editable placeholder: describe the problem statement your team tackled and your role.",
  },
  {
    type: "Symposium (Placeholder)",
    title: "[Add Technical Symposium Event]",
    organization: "[College / Department · Year]",
    description:
      "Editable placeholder: add technical events, coding contests, or workshops you participated in.",
  },
  {
    type: "Paper Presentation (Placeholder)",
    title: "[Add Paper Presentation Topic]",
    organization: "[Conference / Symposium Name · Year]",
    description:
      "Editable placeholder: summarize your paper topic and key technical focus.",
  },
];

export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];
