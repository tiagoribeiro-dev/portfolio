import { experience } from "@/content";

export function Experience() {
  return (
    <ol className="space-y-7">
      {experience.map((role) => (
        <li key={`${role.company}-${role.dates}`}>
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="text-lg font-semibold">{role.company}</h3>
            <p className="shrink-0 tabular-nums text-muted">{role.dates}</p>
          </div>
          <p className="text-muted">{role.title}</p>
          <p className="mt-1.5">{role.summary}</p>
        </li>
      ))}
    </ol>
  );
}
