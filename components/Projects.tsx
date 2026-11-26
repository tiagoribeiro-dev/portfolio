import { featuredProjects, otherProjects } from "@/content";
import { TextLink } from "./Section";

function Stack({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted" aria-label="Stack">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function FeaturedProjects() {
  return (
    <div className="space-y-5">
      {featuredProjects.map((project) => (
        <article
          key={project.name}
          className="rounded-md border border-rule p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="text-lg font-semibold tracking-[-0.01em]">
              {project.name}
            </h3>
            {project.status && (
              <span className="text-sm text-accent">{project.status}</span>
            )}
          </div>
          <p className="mt-2 leading-relaxed">{project.problem}</p>
          <ul className="mt-3 list-disc space-y-1 pl-5 leading-relaxed marker:text-muted">
            {project.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
          {(project.stack.length > 0 || project.links.length > 0) && (
            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <Stack items={project.stack} />
              {project.links.map((link) => (
                <span key={link.href} className="text-sm">
                  <TextLink href={link.href}>{link.label}</TextLink>
                </span>
              ))}
            </div>
          )}
        </article>
      ))}
    </div>
  );
}

export function OtherProjects() {
  return (
    <ul className="divide-y divide-rule border-y border-rule">
      {otherProjects.map((project) => (
        <li key={project.name} className="py-4">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <h4 className="font-medium">
              {project.href ? (
                <TextLink href={project.href}>{project.name}</TextLink>
              ) : (
                project.name
              )}
            </h4>
            {project.note && (
              <span className="text-sm text-muted">{project.note}</span>
            )}
          </div>
          <p className="mt-1 leading-relaxed">{project.description}</p>
          {project.stack && (
            <div className="mt-1">
              <Stack items={project.stack} />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
