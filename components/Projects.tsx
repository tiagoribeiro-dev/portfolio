import { featuredProjects, otherProjects, smallerBuilds } from "@/content";
import { CountUp } from "./CountUp";
import { TextLink } from "./Section";

export function FeaturedProjects() {
  return (
    <div className="space-y-5">
      {featuredProjects.map((project) => (
        <article
          key={project.name}
          className="rounded-md border border-rule p-5 transition-[border-color,transform] duration-300 hover:border-accent/60 motion-safe:hover:-translate-y-1 sm:p-6"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="text-lg font-semibold">
              {project.href ? (
                <TextLink href={project.href}>{project.name}</TextLink>
              ) : (
                project.name
              )}
            </h3>
            {project.status && (
              <span className="text-sm text-muted">{project.status}</span>
            )}
          </div>
          <p className="mt-2">{project.summary}</p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Key facts">
            {project.facts.map((fact) => (
              <li
                key={fact}
                className="rounded bg-accent/8 px-2 py-0.5 text-sm font-medium text-accent"
              >
                <CountUp text={fact} />
              </li>
            ))}
          </ul>
          {project.stack.length > 0 && (
            <p className="mt-3 text-sm text-muted">{project.stack.join(", ")}</p>
          )}
        </article>
      ))}
    </div>
  );
}

export function SmallerBuilds() {
  return (
    <ul className="space-y-1 text-muted">
      {smallerBuilds.map((item) => (
        <li key={item} className="before:mr-2 before:text-accent before:content-['>']">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function OtherProjects() {
  return (
    <ul className="space-y-4">
      {otherProjects.map((project) => (
        <li key={project.name}>
          <span className="font-semibold">
            {project.href ? (
              <TextLink href={project.href}>{project.name}</TextLink>
            ) : (
              project.name
            )}
          </span>
          <span className="text-muted"> — {project.summary}</span>
        </li>
      ))}
    </ul>
  );
}
