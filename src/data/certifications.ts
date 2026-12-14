export type Certification = {
  id: string;
  title: string;
  issuer: string;
};

export const certifications: Certification[] = [
  {
    id: "nvidia-data-science",
    title: "Fundamentals of Accelerated Data Science",
    issuer: "NVIDIA",
  },
  {
    id: "uom-web-dev",
    title: "Web Development Beginners",
    issuer: "University of Moratuwa",
  },
  {
    id: "hackerrank-java-python",
    title: "Java and Python",
    issuer: "HackerRank",
  },
  {
    id: "simplilearn-cpp",
    title: "C++ Programming",
    issuer: "Simplilearn",
  },
];