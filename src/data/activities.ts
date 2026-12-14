export type Activity = {
  id: string;
  role: string;
  organisation: string;
  period?: string;
};

// Same order as the CV.
export const activities: Activity[] = [
  {
    id: "mora-exams",
    role: "Volunteer",
    organisation: "Mora Exams, University of Moratuwa",
    period: "2024 – 2026",
  },
  {
    id: "aiesec",
    role: "Member",
    organisation: "AIESEC",
    period: "Present", // put "YYYY – Present" once the joining year is confirmed
  },
  {
    id: "tamil-literary",
    role: "Member",
    organisation: "Tamil Literary Association, University of Moratuwa",
    period: "2025 – Present",
  },
  {
    id: "prefect",
    role: "Prefect",
    organisation: "Jaffna Vembadi Girls' High School",
    period: "2019 – 2020",
  },
];