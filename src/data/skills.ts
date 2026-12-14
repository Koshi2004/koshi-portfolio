export type SkillGroup = {
  id: string;
  title: string;
  icon: "code" | "brain" | "server" | "database" | "wrench";
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "Programming Languages",
    icon: "code",
    skills: ["Python", "C", "C++", "Java", "VHDL"],
  },
  {
    id: "ml-data",
    title: "Machine Learning & Data Science",
    icon: "brain",
    skills: [
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Scikit-learn",
      "Regression",
      "Classification",
      "Data Preprocessing",
    ],
  },
  {
    id: "web-backend",
    title: "Web & Backend",
    icon: "server",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React.js",
      "Node.js",
      "Express.js",
      "FastAPI",
      "Tailwind CSS",
      "REST APIs",
    ],
  },
  {
    id: "databases",
    title: "Databases",
    icon: "database",
    skills: ["MySQL", "PostgreSQL", "MongoDB", "Redis"],
  },
  {
    id: "tools",
    title: "Tools & Technologies",
    icon: "wrench",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "GitHub Actions",
      "Azure",
      "Linux",
      "Jupyter Notebook",
      "VS Code",
      "Postman",
      "Xilinx Vivado",
    ],
  },
];