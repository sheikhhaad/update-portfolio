import { Metadata } from "next";
import { notFound } from "next/navigation";

import { PROJECTS } from "@/mock/project";
import ProjectDetailClient from "@/components/ProjectDetailClient";

const BASE_URL = "https://sheikhhaad.vercel.app";

const slugToProject = (slug: string) =>
  PROJECTS.find((p) => p.slug === slug);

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
      title: "Project Not Found",
      description: "The requested project was not found.",
    };
  }

  return {
    title: `${project.name} | Haad Sheikh`,
    description: `${project.overview} ${project.description}`.trim(),
    alternates: {
      canonical: `${BASE_URL}/collection/${slug}`,
    },
    openGraph: {
      title: `${project.name} | Haad Sheikh — Portfolio`,
      description: `${project.overview} ${project.description}`.trim(),
      url: `${BASE_URL}/collection/${slug}`,
      siteName: "Haad Sheikh Portfolio",
      type: "website",
      images: [
        {
          url: project.image,
          width: 1200,
          height: 630,
          alt: project.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} | Haad Sheikh`,
      description: `${project.overview} ${project.description}`.trim(),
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
