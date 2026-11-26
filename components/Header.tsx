import { site } from "@/content";
import { TextLink } from "./Section";

export function Header() {
  return (
    <header>
      <h1 className="text-[2rem] font-bold leading-[1.15] tracking-[-0.04em] sm:text-[2.5rem]">
        {site.name}
      </h1>
      <p className="mt-3 leading-snug">{site.role}</p>
      <p className="mt-1 leading-snug text-muted">{site.location}</p>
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
