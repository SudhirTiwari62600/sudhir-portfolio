// Fallback/seed content used when the backend API is unavailable.
// This mirrors the initial MySQL seed data so the public site
// still renders real, non-fake information during local frontend-only development.

export const PROFILE = {
  name: "Sudhir Tiwari",
  title: "Software Developer",
  location: "Jabalpur, Madhya Pradesh, India",
  email: "sudhirtiwari1789@gmail.com",
  phone: "+91-6260020171",
  intro:
    "Software Developer focused on building full-stack applications with Java, Spring Boot, React, and MySQL. Experienced in designing REST APIs, implementing JWT-based authentication, and building responsive, production-style user interfaces.",
  github: "https://github.com/SudhirTiwari62600",
  linkedin: "", // placeholder — add real LinkedIn URL
  leetcode: "", // placeholder — add real LeetCode URL
  gfg: "", // placeholder — add real GeeksforGeeks URL
  resumeUrl: "/resume/Sudhir_Tiwari_Resume.pdf",
  photoUrl: "/images/SudhirTiwari_photo.jpg",
};

export const QUICK_FACTS = [
  "B.Tech — Computer Science & Engineering",
  "Software Developer",
  "Jabalpur, Madhya Pradesh",
  "Full-Stack Development",
  "Problem Solving",
];

export const KEY_STRENGTHS = [
  "Java backend development",
  "Spring Boot REST API development",
  "React full-stack development",
  "Spring Security and JWT",
  "MySQL / database development",
  "Problem solving and DSA",
];

export const SKILLS = [
  {
    category: "Frontend",
    items: ["React.js", "HTML", "CSS", "Tailwind CSS", "JavaScript"],
  },
  {
    category: "Backend",
    items: [
      "Java",
      "Advanced Java",
      "Spring Boot",
      "Spring MVC",
      "Spring Data JPA",
      "Spring Security",
      "JDBC",
      "REST APIs",
      "Microservices",
      "JWT",
    ],
  },
  {
    category: "Database",
    items: ["MySQL", "SQL"],
  },
  {
    category: "CS Fundamentals",
    items: [
      "Object-Oriented Programming",
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Operating Systems",
      "Computer Networks",
      "Software Engineering",
    ],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "Postman", "IntelliJ IDEA", "VS Code", "Maven"],
  },
];

export const PROJECTS = [
  {
    id: 1,
    name: "Agriculture Full-Stack Platform",
    type: "Full Stack",
    description:
      "A full-stack agriculture platform designed to connect agriculture-related users through a digital platform. It provides role-based access and functionality for managing agricultural information and workflows through a React frontend and Spring Boot backend.",
    problemSolved:
      "Digitizes agriculture-related workflows by providing a centralized web application for managing users, agricultural information, crop and land data, market-related information, and role-specific operations.",
    technologies: [
      "React.js",
      "Java",
      "Spring Boot",
      "Spring MVC",
      "Spring Security",
      "MySQL",
      "REST APIs",
      "JWT",
      "Axios",
    ],
    githubUrl: "https://github.com/SudhirTiwari62600/Agriculture-Java-Full-Stack",
    liveDemoUrl: null,
    displayOrder: 1,
  },
  {
    id: 2,
    name: "Quiz Application",
    type: "Full Stack",
    description:
      "A full-stack quiz application that provides an interactive platform for users to participate in programming-related quizzes, while the Spring Boot backend manages quiz data, questions, authentication, and application workflows.",
    problemSolved:
      "Provides a centralized digital platform for conducting and managing quizzes instead of relying on manual quiz processes.",
    technologies: [
      "React.js",
      "Java",
      "Spring Boot",
      "Spring MVC",
      "Spring Data JPA",
      "Spring Security",
      "MySQL",
      "REST APIs",
      "JWT",
    ],
    githubUrl: "https://github.com/SudhirTiwari62600/quiz-app",
    liveDemoUrl: null,
    displayOrder: 2,
  },
  {
    id: 3,
    name: "Banking Application",
    type: "Backend",
    description:
      "A backend banking application designed to manage banking-related operations through structured REST APIs, business logic, database persistence, and a layered Spring Boot architecture.",
    problemSolved:
      "Provides a structured backend for handling banking-related data and operations through APIs rather than manual data handling.",
    technologies: ["Java", "Spring Boot", "Spring Data JPA", "MySQL", "REST APIs"],
    githubUrl: "https://github.com/SudhirTiwari62600/banking-app",
    liveDemoUrl: null,
    displayOrder: 3,
  },
];

export const EXPERIENCE = [
  {
    id: 1,
    type: "INTERNSHIP",
    company: "Oasis Infobyte",
    role: "Frontend Intern",
    description:
      "2-month internship focused on frontend development.",
    startDate: "2024-01-01",
    endDate: "2024-03-31",
    isCurrent: false,
    displayOrder: 1,
  },
  {
    id: 2,
    type: "INTERNSHIP",
    company: "SamaySave Solutions",
    role: "Software Engineer Intern",
    description: "2-month paid internship as a Software Engineer Intern.",
    startDate: "2026-06-01",
    endDate: "2026-08-31",
    isCurrent: false,
    displayOrder: 2,
  },
  {
    id: 3,
    type: "INTERNSHIP",
    company: "FlyRank AI",
    role: "Backend Engineering Intern",
    description: "Backend Engineering Intern, currently ongoing.",
    startDate: "2026-07-01",
    endDate: null,
    isCurrent: true,
    displayOrder: 3,
  },
];

export const FREELANCE = [
  {
    id: 1,
    type: "FREELANCE",
    company: "Handshake AI",
    role: "AI Evaluation Specialist",
    description:
      "Remote, project-based paid program. Currently working on it.",
    startDate: null,
    endDate: null,
    isCurrent: true,
    displayOrder: 1,
  },
];

export const EDUCATION = [
  {
    id: 1,
    degree: "B.Tech — Computer Science and Engineering",
    branch: "Computer Science and Engineering",
    institution: "Gyan Ganga College of Technology, Jabalpur",
    university: "Rajiv Gandhi Proudyogiki Vishwavidyalaya",
    startDate: "2022-08-01",
    endDate: "2026-06-30",
    cgpa: "7.84",
    displayOrder: 1,
  },
];

export const FUNDAMENTALS = [
  {
    category: "Java & OOP",
    topics: ["Java Fundamentals", "OOP Concepts", "Collections", "Exception Handling", "Multithreading"],
  },
  {
    category: "DBMS",
    topics: ["SQL", "Joins", "Normalization", "Transactions", "Indexing", "ACID Properties"],
  },
  {
    category: "Data Structures & Algorithms",
    topics: [
      "Arrays & Strings",
      "Linked Lists",
      "Stack & Queue",
      "Trees & Graphs",
      "Searching & Sorting",
      "Problem Solving",
    ],
  },
  {
    category: "Operating Systems",
    topics: ["Processes & Threads", "CPU Scheduling", "Memory Management", "Deadlocks", "File Systems"],
  },
  {
    category: "Computer Networks",
    topics: ["OSI & TCP/IP", "HTTP/HTTPS", "TCP/UDP", "DNS", "IP & Routing"],
  },
  {
    category: "Software Engineering",
    topics: ["SDLC", "Agile & Waterfall", "Software Testing", "Version Control", "Software Development Practices"],
  },
];
