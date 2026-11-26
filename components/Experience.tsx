import { experience } from "@/content";

export function Experience() {
  return (
    <ol className="space-y-8">
      {experience.map((role) => (
        <li
          key={`${role.company}-${role.dates}`}
          className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6"
        >
          <p className="text-sm tabular-nums text-muted sm:pt-[0.15rem]">
            {role.dates}
          </p>
          <div>
            <h3 className="font-medium">
              {role.title}
              <span className="font-normal text-muted">
                {" "}
                at {role.company}
                {role.location ? `, ${role.location}` : ""}
              </span>
            </h3>
            <p className="mt-1 leading-relaxed">{role.summary}</p>
            {role.note && (
              <p className="mt-1 text-sm text-muted">{role.note}</p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
