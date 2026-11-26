import { site } from "@/content";
import { TextLink } from "./Section";

export function Header() {
  return (
    <header>
      <h1 className="text-[1.875rem] font-semibold leading-tight tracking-[-0.02em]">
        {site.name}
      </h1>
      <p className="mt-2 text-[0.975rem] leading-relaxed text-muted">
        {site.tagline}
      </p>
      <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem]">
        {site.links.map((link) => (
          <li key={link.label}>
            <TextLink href={link.href}>{link.label}</TextLink>
          </li>
        ))}
      </ul>
    </header>
  );
}
