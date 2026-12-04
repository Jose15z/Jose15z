import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, getProject, getNextProject } from "@/data/projects";
import { site } from "@/lib/site";
import { CaseStudy } from "@/components/case-study/CaseStudy";

// The whole page is derived from the slug, so there is no shared shell worth prefetching.
// Every slug is prerendered by generateStaticParams, so the blocking render is a static file.
export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const title = `${project.name} — Case study`;
  const description = project.summary.en;
  const images = project.cover ? [{ url: project.cover.src, width: project.cover.width, height: project.cover.height, alt: project.cover.alt.en }] : undefined;
  return {
    title,
    description,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: { type: "article", url: `/projects/${slug}`, title: `${title} | ${site.name}`, description, images },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return <CaseStudy project={project} next={getNextProject(slug)} />;
}
