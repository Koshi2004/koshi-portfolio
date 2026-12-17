export type EducationEntry = {
  id: string;
  title: string;
  institution?: string;
  period?: string;
  details: string[];
  year?: String;
};

// Newest first. To add CGPA later, put it in `details` for "uom" once verified.
export const education: EducationEntry[] = [
  {
    id: "uom",
    title: "B.Sc. Engineering (Hons) in Computer Science and Engineering",
    institution: "University of Moratuwa",
    period: "Intake 2024 – Present",
    details: [],
  },
  {
    id: "al",
    title: "G.C.E. Advanced Level – Physical Science",
    institution: "Jaffna Vembadi Girls' High School",
    year: "2023",
    details: [
      "Subjects: Combined Mathematics, Physics, Chemistry",
      "3 Distinctions",
      "66th in the country, 2nd in the district",
      "Z-score: 2.6936",
    ],
  },
  {
    id: "ol",
    title: "G.C.E. Ordinary Level",
    institution: "Jaffna Vembadi Girls' High School",
    year: "2020",
    details: ["9 Distinctions"],
  },
];