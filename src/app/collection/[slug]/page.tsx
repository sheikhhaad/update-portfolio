import { Metadata } from "next";
import { notFound } from "next/navigation";

import { PROJECTS } from "@/mock/project";
import ProjectDetailClient from "@/components/ProjectDetailClient";

const BASE_URL = "https://sheikhhaad.vercel.app";

const slugToProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);

const truncate = (text: string, max = 150) =>
  text.length > max ? text.slice(0, max).trim() + "…" : text;

interface PageParams {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { slug } = await params;
  const project = slugToProject(slug);

  if (!project) {
    return {
      title: { absolute: "Project Not Found | Haad Sheikh" },
      description: "The requested project was not found.",
    };
  }

  const title = project.name;
  const ogTitle = `${project.name} | Haad Sheikh`;
  const desc = truncate(`${project.overview} — ${project.description}`);

  return {
    title,
    description: desc,
    alternates: {
      canonical: `${BASE_URL}/collection/${slug}`,
    },
    openGraph: {
      title: ogTitle,
      description: desc,
      url: `${BASE_URL}/collection/${slug}`,
      siteName: "Haad Sheikh Portfolio",
      type: "website",
      images: [
        {
          url: project.image,
          width: 1200,
          height: 630,
          alt: `${project.name} — Project Preview by Haad Sheikh`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: desc,
      images: [project.image],
    },
    robots: "index, follow, max-snippet:-1, max-image-preview:large",
  };
}

export default async function ProjectDetailPage({
  params,
}: PageParams) {
  const { slug } = await params;
  const project = slugToProject(slug);

  if (!project) {
    notFound();
  }

  const isExternal = /^https?:\/\//.test(project.link);

  return <ProjectDetailClient project={project} isExternal={isExternal} />;
}
