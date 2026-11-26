import { about, contact, site } from "@/content";
import { Header } from "@/components/Header";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { Section, TextLink } from "@/components/Section";
import { Experience } from "@/components/Experience";
import { FeaturedProjects, OtherProjects, SmallerBuilds } from "@/components/Projects";

export default function Home() {
  return (
    <>
      <RevealOnScroll />
      <div className="mx-auto w-full max-w-[680px] px-5 pt-12 pb-12 sm:px-6 sm:pt-20">
        <Header />

        <main>
          <Section id="about" title="About">
            <div className="space-y-4">
              {about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Section>

          <Section id="experience" title="Experience">
            <Experience />
          </Section>

          <Section id="projects" title="Projects">
            <FeaturedProjects />
            <h3 className="mt-10 mb-4 font-semibold text-muted">More projects</h3>
            <OtherProjects />
            <h3 className="mt-10 mb-4 font-semibold text-muted">Smaller builds</h3>
            <SmallerBuilds />
          </Section>

          <Section id="contact" title="Contact">
            <p>{contact}</p>
            <p className="mt-2">
              <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink>
            </p>
          </Section>
        </main>

        <footer className="mt-24 text-sm text-muted">© 2026 {site.name}</footer>
      </div>
    </>
  );
}
