export type Category = "ml-data" | "backend" | "full-stack" | "systems-hardware";

export type VisualKind = "schema" | "app" | "memory" | "chip" | "curve" | "pipeline" | "digits";

export type Screenshot = {
  src: string; // path inside /public, e.g. "/projects/medsync/dashboard.png"
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  title: string;
  status: "completed" | "in-progress";
  label?: string; // e.g. "Course Project", "Personal Project"
  categories: Category[];
  visual: VisualKind; // used for the placeholder when there is no screenshot
  description: string;
  contributions?: string[];
  completed?: string[];
  notCompleted?: string[];
  tech: string[];
  links?: { github?: string; demo?: string }; // omitted = button not shown
  screenshots?: Screenshot[]; // omitted = illustrated placeholder shown
};