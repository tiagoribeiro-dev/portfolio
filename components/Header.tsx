import { site } from "@/content";
import { TextLink } from "./Section";
import { Terminal } from "./Terminal";

export function Header() {
  return (
    <header>
      <Terminal />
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
