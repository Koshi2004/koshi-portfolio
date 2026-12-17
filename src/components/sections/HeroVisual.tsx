import { site } from "@/data/site";

const details = [
  { label: "Education", value: "B.Sc. Eng. (Hons) in CSE" },
  { label: "Focus", value: "Machine Learning, Data Science, Backend" },
  { label: "Open to", value: "Software Engineering Internships" },
];

export function HeroVisual() {
  return (
    <div className="card-hover group rounded-2xl border border-border bg-surface p-6">
      <div className="flex flex-col items-center text-center">
        <div className="size-40 overflow-hidden rounded-full border-2 border-accent">
          <img
            src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/profile.jpeg`}
            alt={site.name}
            width={160}
            height={160}
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
          />
        </div>
        <p className="mt-4 text-lg font-semibold">{site.name}</p>
        <p className="font-mono text-sm text-muted">University of Moratuwa</p>
      </div>

      <dl className="mt-6">
        {details.map((item) => (
          <div
            key={item.label}
            className="border-t border-border py-3 transition-transform duration-300 hover:translate-x-1 motion-reduce:transform-none"
          >
            <dt className="font-mono text-xs uppercase tracking-wider text-accent">
              {item.label}
            </dt>
            <dd className="mt-1 text-sm">{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}