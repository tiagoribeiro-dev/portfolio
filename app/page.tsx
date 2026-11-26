import { about, contact, site } from "@/content";
import { Header } from "@/components/Header";
import { Section, TextLink } from "@/components/Section";
import { Experience } from "@/components/Experience";
import { FeaturedProjects, OtherProjects } from "@/components/Projects";

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-[680px] px-5 pt-20 pb-12 sm:px-6 sm:pt-28">
      <Header />

      <main>
        <Section id="about" title="About">
          <p className="text-[1.05rem] leading-[1.7]">{about}</p>
        </Section>

        <Section id="experience" title="Experience">
          <Experience />
        </Section>

        <Section id="projects" title="Projects">
          <FeaturedProjects />
          <h3 className="mt-12 mb-2 text-sm font-medium text-muted">
            Other projects
          </h3>
          <OtherProjects />
        </Section>

        <Section id="contact" title="Contact">
          <p className="text-[1.05rem] leading-relaxed">{contact.line}</p>
          <p className="mt-2 text-[1.05rem]">
            <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink>
          </p>
        </Section>
      </main>

      <footer className="mt-24 text-sm text-muted">
        © 2026 {site.name}
      </footer>
    </div>
  );
}
