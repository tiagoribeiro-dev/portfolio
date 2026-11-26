import { site } from "@/content";
import { TextLink } from "./Section";

export function Header() {
  return (
    <header>
      <h1 className="text-[2.5rem] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[2.75rem]">
        {site.name}
      </h1>
      <p className="mt-3 text-lg leading-snug">{site.role}</p>
      <p className="mt-1 text-lg leading-snug text-muted">{site.location}</p>
      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
        {site.links.map((link) => (
          <li key={link.label}>
            <TextLink href={link.href}>{link.label}</TextLink>
          </li>
        ))}
      </ul>
    </header>
  );
}
