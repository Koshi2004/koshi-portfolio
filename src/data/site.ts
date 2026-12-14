export const site = {
  name: "Koshika Rakumar",
  shortName: "Koshi",
  initials: "KR",
  role: "Computer Science & Engineering Undergraduate",
  focus: "Exploring Machine Learning, Data Science & Backend Development",
  intro:
    "I'm a Computer Science and Engineering undergraduate at the University of Moratuwa. I enjoy building practical software, working with data, and learning new technologies by making hands-on projects.",
  email: "rakukoshi@gmail.com",
  github: "https://github.com/Koshi2004",
  linkedin: "https://www.linkedin.com/in/koshika-rakumar-732b33336/",
  cv: "/cv/Koshika-Rakumar-CV.pdf" as string | null,
} as const;

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "achievements", label: "Achievements" },
  { id: "activities", label: "Activities" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
] as const;