export type Activity = {
  id: string;
  role: string;
  organisation: string;
  period?: string;
};

export const activities: Activity[] = [
  {
    id: "mora-exams",
    role: "Volunteer",
    organisation: "Mora Exams, University of Moratuwa",
    period: "2024–2026",
  },
  {
    id: "tamil-literary",
    role: "Member",
    organisation: "Tamil Literary Association, University of Moratuwa",
    period: "2025–Present",
  },
  {
    id: "aiesec",
    role: "Member",
    organisation: "AIESEC",
  },
  {
    id: "prefect",
    role: "Prefect",
    organisation: "Jaffna Vembadi Girls' High School",
    period: "2019–2020",
  },
];