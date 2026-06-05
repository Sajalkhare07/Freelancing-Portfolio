import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { Button } from "@/components/ui/Button";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")
  }));
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find(
    (item) => item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") === slug
  );

  if (!project) {
    notFound();
  }

  return (
    <main className="container-x min-h-screen pt-40">
      <p className="section-label mb-4">{project.category}</p>
      <h1 className="max-w-4xl font-syne text-5xl font-extrabold tracking-[-0.05em] md:text-7xl">{project.title}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-on-muted/72">{project.description}</p>
      <Button href="/work" variant="glass" className="mt-10">
        Back to Work
      </Button>
    </main>
  );
}
