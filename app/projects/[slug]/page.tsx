import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MarkdownView } from "@/components/ide/MarkdownView";
import { getDoc, projectSlugList } from "@/lib/files";

export function generateStaticParams() {
  return projectSlugList.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDoc(`/projects/${slug}`);
  if (!doc) return {};
  return {
    title: doc.title,
    description: doc.description,
    openGraph: { title: `${doc.title} — Tiago Ribeiro`, description: doc.description, url: doc.href },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const doc = getDoc(`/projects/${slug}`);
  if (!doc) notFound();
  return <MarkdownView html={doc.html} />;
}
