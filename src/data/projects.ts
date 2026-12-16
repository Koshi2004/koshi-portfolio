import type { Category, Project } from "@/types";

export const categoryLabels: Record<Category, string> = {
  "ml-data": "ML / Data Science",
  backend: "Backend",
  "full-stack": "Full Stack",
  "systems-hardware": "Systems / Hardware",
};

export const categoryOrder: Category[] = [
  "ml-data",
  "backend",
  "full-stack",
  "systems-hardware",
];

export const projects: Project[] = [
  {
    slug: "medsync",
    screenshots: [{ src: "/projects/medsync.png", alt: "MedSync home page", width: 1280, height: 640 }],
    title: "MedSync – Clinic Management System",
    status: "completed",
    label: "Course Project · CS3043",
    categories: ["full-stack", "backend"],
    visual: "schema",
    description:
      "A full-stack clinic management system designed for Sri Lankan clinics, featuring patient management, queue-based appointments, doctor consultations, prescriptions, billing, insurance, and administration.",
    contributions: [
      "Designed doctor-related database tables, triggers, functions, views, and stored procedures.",
      "Built the doctor data layer connected to PostgreSQL.",
      "Developed doctor dashboards, patient queues, schedules, working hours, profiles, and settings.",
      "Implemented consultation workflows, prescriptions, and medication/allergy safety-related features.",
      "Worked on database protections for overlapping doctor time slots.",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "Flyway",
      "Tailwind CSS",
      "Zod",
      "Docker",
      "GitHub Actions",
      "Azure",
      "Playwright",
    ],
    links: {
      github: "https://github.com/Koshi2004/MedSync",
      demo: "https://medsync-uom-ewephsdhgzcedhax.indiasouthcentral-01.azurewebsites.net",
    },
  },
  {
    slug: "sced",
    title: "Smart Campus Event Dashboard (SCED)",
    status: "completed",
    label: "Course Project · CS1040",
    categories: ["full-stack"],
    visual: "app",
    description:
      "A full-stack university event management application with authentication, CRUD operations, event creation, registration and management, and automated email reminders and notifications.",
    tech: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MySQL",
      "JWT",
      "Nodemailer",
      "node-cron",
      "Axios",
    ],
    links: { github: "https://github.com/Koshi2004/SCED_Project" },
  },
  {
    slug: "pintos",
    title: "Pintos – Operating System Kernel Implementation",
    status: "completed",
    label: "Course Project · CS2043",
    categories: ["systems-hardware"],
    visual: "memory",
    description:
      "An educational x86 operating system implementation. Completed work covers thread scheduling, process management, system calls and file I/O; the full list is below.",
    completed: [
      "Thread scheduling",
      "Alarm clock",
      "Priority scheduling",
      "Priority donation",
      "Argument passing",
      "Process management",
      "System calls",
      "File I/O",
      "User-memory validation",
    ],
    notCompleted: ["Virtual memory", "File system"],
    tech: ["C", "x86", "Linux", "Docker", "QEMU", "Bochs", "Make"],
    links: { github: "https://github.com/Koshi2004/PintOS" },
  },
  {
    slug: "nanoprocessor",
    screenshots: [{ src: "/projects/nanoprocessor.png", alt: "NanoProcessor schematic in Vivado", width: 1895, height: 750 }],
    title: "4-Bit NanoProcessor – VHDL FPGA Implementation",
    status: "completed",
    label: "Course Project · CS1050",
    categories: ["systems-hardware"],
    visual: "chip",
    description:
      "A modular 4-bit nanoprocessor with an extended 14-instruction ISA, ALU operations, register management, and FPGA deployment.",
    tech: ["VHDL", "Xilinx Vivado", "BASYS 3", "Artix-7 FPGA"],
    links: { github: "https://github.com/Koshi2004/Nano_Processor" },
  },
  {
    slug: "prognose",
    title: "Prognose – Student Performance Prediction",
    status: "in-progress",
    label: "Personal Project",
    categories: ["ml-data", "backend"],
    visual: "curve",
    description:
      "A machine learning project exploring student performance prediction using academic and personal features, covering data preparation, model training, evaluation, and a FastAPI backend.",
    tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "FastAPI"],
    links: { github: "https://github.com/Koshi2004/Prognose" },
  },
  {
    slug: "handwritten-number-recognition",
    title: "Handwritten Number Recognition",
    status: "in-progress",
    label: "Personal Project",
    categories: ["ml-data"],
    visual: "digits",
    description: "A handwritten digit recognition project, currently in progress.",
    tech: [], // add the real stack once confirmed
    links: { github: "https://github.com/Koshi2004/Handwritten-Number-Recognition" },
  },
  {
    slug: "forecastiq",
    title: "ForecastIQ – Sales Forecasting Data Pipeline",
    status: "in-progress",
    label: "Personal Project",
    categories: ["ml-data"],
    visual: "pipeline",
    description:
      "A data processing project involving CSV extraction, filtering, cleaning, validation, and time-series feature preparation for sales forecasting.",
    tech: ["Python", "Pandas", "NumPy", "Git", "Time-series data processing"],
    links: { github: "https://github.com/Koshi2004/forecastiq" },
  },
];