export const resumeUrl =
  "https://drive.google.com/file/d/12LsB5uOkq0K48BrXeHZ5SU_AJ4x9vcyA/view?usp=sharing";

export const navItems = [
  { id: "home", label: "#home", path: "/" },
  { id: "education", label: "#education", path: "/education" },
  { id: "projects", label: "#projects", path: "/projects" },
  { id: "skills", label: "#skills", path: "/skills" },
  { id: "contact", label: "#contact-me", path: "/contact-me" },
];

export const socialLinks = [
  {
    label: "GitHub",
    url: "https://github.com/pArZiVaL-18",
    type: "github",
  },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/roshan-malkar-8670b4218/",
    type: "linkedin",
  },
  {
    label: "LeetCode",
    url: "https://leetcode.com/u/RoshanMalkar/",
    type: "leetcode",
  },
  {
    label: "Instagram",
    url: "https://www.instagram.com/roshan_1601/",
    type: "instagram",
  },
];

export const typewriterTitles = [
  "- a developer;",
  "- a problem solver;",
  "- a coder;",
  "- a tech enthusiast;",
  "- a learner;",
];

export const quoteFallback = {
  content:
    "Control can sometimes be an illusion. But sometimes you need illusion to gain control.",
  author: "Mr. Who",
};

export const educationItems = [
  {
    year: "2024-26",
    score: "(FY) CGPA 9",
    details: "Pursuing Master's degree in Computer Applications from",
    institute: "Fergusson College Pune.",
    active: true,
  },
  {
    year: "2021-24",
    score: "CGPA 9.17",
    details: "Graduated with B.Sc. in Computer Science from",
    institute: "MES Abasaheb Garware College, Pune.",
    active: false,
  },
  {
    year: "2019-21",
    score: "Per 88.17%",
    details: "Completed HSC (12th Grade - Science Stream) from",
    institute: "Rani Parvati Devi Jr College Sawantwadi, Maharashtra.",
    active: false,
  },
  {
    year: "2018-19",
    score: "Per 90.60%",
    details: "Completed SSC (10th Grade) from",
    institute:
      "Madhyamik Vidyalay & Kanishth Mahavidyalay Sangeli Sawantwadi, Maharashtra.",
    active: false,
  },
];

export const projects = [
  {
    title: "Algo-Visualizer",
    image: "/project1.png",
    tags: ["HTML", "CSS", "JavaScript"],
    description:
      "An application that visually demonstrates how sorting algorithms work.",
    github: "https://github.com/pArZiVaL-18/Sorting-Algo-Visualizer",
    live: "https://parzival-18.github.io/Sorting-Algo-Visualizer/",
  },
  {
    title: "Rovams-Connect",
    image: "/zoom.png",
    tags: ["React", "Node.js", "Express", "MongoDB", "WebRTC", "Socket.IO"],
    description: "A web-based Zoom clone with real-time collaboration.",
    github: "https://github.com/pArZiVaL-18/ZoomClone",
    live: "https://zoomclonefrontend2.onrender.com",
  },
  {
    title: "Retro-Pig-Game",
    image: "/project4.png",
    tags: ["HTML5", "CSS3", "JavaScript"],
    description: "A two-player browser game built with JavaScript.",
    github: "https://github.com/pArZiVaL-18/retro-pong-game",
    live: "https://parzival-18.github.io/retro-pong-game/",
  },
];

export const skillCategories = [
  {
    title: "Programming Languages",
    items: [
      {
        name: "Java",
        level: 90,
        details: "Object-oriented programming language",
        tooltip: "Used for solving almost all LeetCode problems.",
      },
      {
        name: "C",
        level: 90,
        details: "Beginner-friendly procedural programming language",
        tooltip: "Heavily used while learning DSA in academics.",
      },
      {
        name: "Python",
        level: 50,
        details: "High-level, versatile programming language",
        tooltip: "Used occasionally for fundamentals and scripting.",
      },
      {
        name: "SQL",
        level: 60,
        details: "Database query language",
        tooltip: "Used for writing academic and project queries.",
      },
    ],
  },
  {
    title: "Frontend",
    items: [
      {
        name: "HTML",
        level: 95,
        details: "Markup language for web content",
        tooltip: "Used in all my projects.",
      },
      {
        name: "CSS",
        level: 90,
        details: "Styling and layout for web pages",
        tooltip: "Extensively used in my Algo-Visualizer project.",
      },
      {
        name: "JavaScript",
        level: 85,
        details: "Interactive behavior on websites",
        tooltip: "Used in almost all my projects.",
      },
      {
        name: "React",
        level: 50,
        details: "Frontend JavaScript library",
        tooltip: "Used in my Zoom-clone project frontend.",
      },
    ],
  },
  {
    title: "Databases & Tools",
    items: [
      {
        name: "MongoDB",
        level: 50,
        details: "NoSQL database for modern apps",
        tooltip: "Used in Zoom-clone and Wanderlust projects.",
      },
      {
        name: "MySQL",
        level: 60,
        details: "Relational database management system",
        tooltip: "Used while learning database fundamentals.",
      },
      {
        name: "Git",
        level: 60,
        details: "Version control system",
        tooltip: "Used for source control across projects.",
      },
    ],
  },
  {
    title: "Backend",
    items: [
      {
        name: "Node.js",
        level: 70,
        details: "JavaScript runtime for backend",
        tooltip: "Used in Zoom-clone and Wanderlust projects.",
      },
      {
        name: "Express.js",
        level: 70,
        details: "Web framework for Node.js",
        tooltip: "Used for creating REST APIs.",
      },
      {
        name: "EJS",
        level: 65,
        details: "Templating engine for dynamic HTML",
        tooltip: "Used in the Wanderlust project.",
      },
    ],
  },
];

export const contactInfo = {
  introTitle: "Message me here",
  introSubtitle: "Feel free to reach out anytime!",
  phoneLabel: "+91 99999 99999",
  phoneHref: "tel:+919999999999",
  emailLabel: "malkarroshan7@gmail.com",
  emailHref: "mailto:malkarroshan7@gmail.com",
  linkedinLabel: "Roshan Malkar on LinkedIn",
  linkedinHref: "https://www.linkedin.com/in/roshan-malkar-8670b4218",
};
