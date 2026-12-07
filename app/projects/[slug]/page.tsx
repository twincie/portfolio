import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Icon from "../../Icon";
import PageHeader from "../../PageHeader";
import { projectPath, projects } from "../../projects";
import { socialImage } from "../../site";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject(params: ProjectPageProps["params"]) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = await getProject(params);
  const title = `${project.title} | Johnson Oyebode`;
  const url = projectPath(project.slug);

  return {
    title,
    description: project.overview,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: project.overview,
      url,
      type: "article",
      siteName: "Johnson Oyebode Portfolio",
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.overview,
      images: [socialImage.url],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await getProject(params);

  return (
    <>
      <PageHeader />
      <main className="case-study shell" id="main-content" tabIndex={-1}>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Native navigation avoids duplicate fragments in the static export. */}
        <a className="text-link case-back" href="/#work">Back to projects</a>

        <article aria-labelledby="case-title">
          <header className="case-hero">
            <p className="case-label"><Icon name={project.icon} /> Case study</p>
            <h1 className="detail-title" id="case-title">{project.title}</h1>
            <p className="detail-intro">{project.overview}</p>
          </header>

          <div className="case-layout">
            <div className="case-story">
              <section>
                <h2>The problem</h2>
                <p>{project.problem}</p>
              </section>
              <section>
                <h2>What I built</h2>
                <p>{project.approach}</p>
              </section>
              <section>
                <h2>What it does</h2>
                <ul className="case-capabilities">
                  {project.capabilities.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </section>
            </div>

            <aside className="case-stack" aria-labelledby="case-stack-title">
              <h2 id="case-stack-title">Technologies</h2>
              <dl>
                {project.technologies.map(({ name, use }) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{use}</dd>
                  </div>
                ))}
              </dl>
              {project.repository && (
                <a className="primary-link" href={project.repository}>
                  <Icon name="github" /> View on GitHub
                </a>
              )}
            </aside>
          </div>
        </article>
      </main>
    </>
  );
}
