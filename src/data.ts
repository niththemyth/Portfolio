export interface Profile {
  name: string;
  tagline: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  photo: string;
}

export interface ExperienceEntry {
  role: string;
  company: string;
  companyLinkedIn: string;
  logo: string;
  location: string;
  dates: string;
  bullets: string[];
}

export interface Project {
  title: string;
  dates: string;
  tech: string[];
  description: string;
  bullets: string[];
  image: string;
  liveUrl?: string;
  repoUrl?: string;
  linkLabel: string;
  linkUrl: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export const profile: Profile = {
  name: "Nithin Boopalan",
  tagline: "Computer Engineering @ UIUC — Software Engineer",
  location: "Naperville, IL",
  email: "nithinb2004@gmail.com",
  github: "https://github.com/niththemyth",
  linkedin: "https://www.linkedin.com/in/nithinb2",
  photo: "logos/nithin.jpg"
};

export const experience: ExperienceEntry[] = [
  {
    role: "Digital Business Enablement Intern",
    company: "Philips-Medisize, a Molex company",
    companyLinkedIn: "https://www.linkedin.com/company/philips-medisize/",
    logo: "logos/philips-medisize.png",
    location: "Hudson, WI",
    dates: "May 2026 – Present",
    bullets: []
  },
  {
    role: "Course Assistant, CS 417 (Virtual Reality)",
    company: "University of Illinois Urbana-Champaign",
    companyLinkedIn: "https://www.linkedin.com/school/university-of-illinois-urbana-champaign/",
    logo: "logos/uiuc.png",
    location: "Champaign, IL",
    dates: "January 2026 – Present",
    bullets: [
      "Supported students building real-time VR applications in Unity with C#, debugging 3D interactions, input handling, and performance issues across weekly programming assignments.",
      "Guided students through 5+ core VR topics, including visual/audio display technology, tracking, human perception, psychophysics, and VR user interface design."
    ]
  },
  {
    role: "Software Engineering Intern",
    company: "Pragmatrix",
    companyLinkedIn: "https://www.linkedin.com/company/pragmatrix",
    logo: "logos/pragmatrix.png",
    location: "Chicago, IL",
    dates: "May 2025 – October 2025",
    bullets: [
      "Developed a unique 6-character patient code generator in Go using Base62 hashing, ensuring 100% uniqueness across 10,000+ records via PostgreSQL constraints; integrated into the React frontend for real-time display.",
      "Built Cypress end-to-end (E2E) test suites for core workflows (forms, authentication, role-based access), raising test coverage from 45% to 90% and reducing post-deployment bugs through earlier CI detection.",
      "Delivered 4 major product features across 3 Agile sprints in collaboration with engineering, design, and PM; contributed to React and Golang codebases, boosting overall platform usage by 20%."
    ]
  },
  {
    role: "Software Engineering Intern",
    company: "Ensar Solutions Inc",
    companyLinkedIn: "https://www.linkedin.com/company/ensar-solutions-inc",
    logo: "logos/ensar.png",
    location: "Naperville, IL",
    dates: "May 2024 – August 2024",
    bullets: [
      "Created a LinkedIn/Twitter profile-matching tool using OpenAI + LangChain agents that resolves names to profiles with confidence scoring and disambiguation; achieved 90% accuracy and cut lookup time from minutes to seconds.",
      "Engineered a chatbot to answer questions from PDFs, improving document accessibility and reducing retrieval times.",
      "Ran prompt-engineering experiments to improve LLM response relevance by varying system prompts and formatting."
    ]
  }
];

export const projects: Project[] = [
  {
    title: "GPT-2 CUDA",
    dates: "August 2025 – December 2025",
    tech: ["CUDA", "C++"],
    description: "GPU-accelerated GPT-2 inference kernels written from scratch in CUDA.",
    bullets: [
      "Implemented 6 GPU-accelerated CUDA kernels for GPT-2 inference, covering encoder, layer normalization, matrix multiplication, attention, residual, and GeLU operations across 3 milestones.",
      "Optimized 2 transformer compute stages: multi-head self-attention and feed-forward execution, enabling GPU-based next-token generation over 12 decoder layers at runtime."
    ],
    image: "projects/gpt2-cuda.svg",
    linkLabel: "GitHub →",
    linkUrl: "https://github.com/niththemyth"
  },
  {
    title: "ScoreLink",
    dates: "July 2025 – Present",
    tech: ["C++", "Arduino", "React", "TypeScript"],
    description: "End-to-end live scoreboard system streaming real game scores from hardware to the web.",
    bullets: [
      "Assembled an end-to-end scoreboard system that streams live game scores to a web app for local high schools and recreation centers, eliminating manual entry and improving the spectator experience with real-time updates.",
      "Interfaced Daktronics scoreboard's RS-232 port with an Arduino UNO R4 Wi-Fi via MAX3232 for TTL conversion.",
      "Programmed the Arduino in C++ to parse and transmit structured game data to the backend over Wi-Fi.",
      "Created a real-time React web app to display live scores streamed from the Arduino via Wi-Fi."
    ],
    image: "projects/scorelink.svg",
    linkLabel: "GitHub →",
    linkUrl: "https://github.com/niththemyth"
  },
  {
    title: "HealthPal",
    dates: "May 2025 – Present",
    tech: ["Go (Golang)", "React", "TypeScript", "PostgreSQL"],
    description: "AI-powered symptom tracking web app with GPT-4 insights.",
    bullets: [
      "Developing an AI-powered symptom tracking web app using React, Tailwind CSS, and OpenAI GPT-4 API.",
      "Implemented a scalable Golang REST API backend to handle symptom input and generate structured AI responses.",
      "Used GORM with PostgreSQL to model user data and persist symptom logs for trend analysis."
    ],
    image: "projects/healthpal.png",
    liveUrl: "https://health-pal-tawny.vercel.app",
    repoUrl: "https://github.com/niththemyth/HealthPal",
    linkLabel: "Live Demo →",
    linkUrl: "https://health-pal-tawny.vercel.app"
  },
  {
    title: "SLC-3 Processor",
    dates: "February 2025 – April 2025",
    tech: ["SystemVerilog", "C"],
    description: "16-bit pipelined processor on a custom ISA, running on FPGA hardware.",
    bullets: [
      "Designed and implemented a 16-bit pipelined SLC-3 processor in SystemVerilog, based on a custom ISA.",
      "Wrote and compiled C programs for testing via the Vitis software platform, verifying functionality in hardware.",
      "Deployed to Basys 3 (Xilinx Artix-7) FPGA to verify instruction execution and real-time processor behavior."
    ],
    image: "projects/slc3.svg",
    linkLabel: "GitHub →",
    linkUrl: "https://github.com/niththemyth"
  }
];

export const skills: SkillGroup[] = [
  {
    label: "Languages",
    items: ["Python", "C", "C++", "Java", "Go (Golang)", "JavaScript", "TypeScript", "SQL", "SystemVerilog"]
  },
  {
    label: "Frontend & UI",
    items: ["React", "Vite", "Tailwind CSS", "HTML/CSS", "MUI (Material UI)", "Aseprite", "Pygame"]
  },
  {
    label: "Backend, Data & AI",
    items: ["Node.js", "Express", "Flask", "FastAPI", "REST APIs", "OAuth 2.0", "OIDC", "JWT", "GORM", "PostgreSQL", "MySQL", "MongoDB", "pandas", "NumPy", "OpenAI API", "LangChain", "PyTorch"]
  },
  {
    label: "Cloud & DevOps",
    items: ["AWS", "Docker", "CI/CD (GitHub Actions, Travis CI)", "Git", "Linux", "Cypress", "Postman"]
  }
];
