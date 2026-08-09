import projects from "@/data/projects";

// Runs because it's in layout.js (a server component). page.js is
// "use client" so it can't export metadata — this is what actually
// gives each project page its own title/description/OG image.
export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = projects.find((p) => p.id.toString() === id);
  if (!project) return { title: "Project Not Found" };

  const title = `${project.name} — ${project.tagline}`;
  const description = project.tagline || project.description?.slice(0, 155);
  const url = `/projects/${project.id}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${project.name} | Hemax Patel`,
      description,
      type: "website",
      url,
      images: project.images?.[0]
        ? [{ url: project.images[0], width: 1200, height: 630, alt: `${project.name} — ${project.tagline}` }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} | Hemax Patel`,
      description,
      images: project.images?.[0] ? [project.images[0]] : undefined,
    },
  };
}

export async function generateStaticParams() {
  return projects.map((project) => ({ id: project.id.toString() }));
}

export default async function ProjectLayout({ children, params }) {
  const { id } = await params;
  const project = projects.find((p) => p.id.toString() === id);
  if (!project) return children;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.description,
    url: `https://hemax.is-a.dev/projects/${project.id}`,
    image: project.images?.[0] ? `https://hemax.is-a.dev${project.images[0]}` : undefined,
    author: { "@type": "Person", name: "Hemax Patel", url: "https://hemax.is-a.dev" },
    keywords: project.techStack?.join(", "),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  );
}