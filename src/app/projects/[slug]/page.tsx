import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectCaseStudy from "../../../components/ProjectCaseStudy";
import { getProjectBySlug, projects } from "../../../data/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects
    .filter((project): project is typeof project & { slug: string } =>
      Boolean(project.slug && project.caseStudy)
    )
    .map((project) => ({
      slug: project.slug,
    }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project || !project.caseStudy) {
    return {
      title: "Project Not Found | Subhangi Dhasmana",
    };
  }

  return {
    title: `${project.title} | Subhangi Dhasmana`,
    description: project.caseStudy.subtitle,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project || !project.caseStudy) {
    notFound();
  }

  return <ProjectCaseStudy project={project} />;
}
