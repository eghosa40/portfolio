import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, getProject } from "@/lib/projects";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <SiteHeader />
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-6 pb-16">
        <Link
          href="/#work"
          className="group inline-flex w-fit items-center gap-2 rounded-full bg-tag-bg px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span
            aria-hidden="true"
            className="transition-transform group-hover:-translate-x-0.5"
          >
            &larr;
          </span>
          Back to projects
        </Link>

        <header className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold">
            {project.title}
            {project.context ? (
              <span className="font-normal text-muted"> · {project.context}</span>
            ) : null}
          </h1>
          <p className="text-sm text-muted">{project.year}</p>
          <p className="text-foreground">{project.blurb}</p>
        </header>

        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold">
            {project.category === "writing" ? "Methods & tools" : "Tech stack"}
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-tag-bg px-3 py-1 text-xs text-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold">
            {project.category === "writing" ? "Findings" : "What it does"}
          </h2>
          <ul className="list-disc space-y-1 pl-5 text-foreground">
            {project.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </section>

        {project.screenshots.length > 0 ? (
          <section className="flex flex-col gap-3">
            <h2 className="text-lg font-semibold">Screenshots</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {project.screenshots.map((screenshot) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={screenshot.src}
                  src={screenshot.src}
                  alt={screenshot.alt}
                  className="rounded-xl border border-border"
                />
              ))}
            </div>
          </section>
        ) : null}

        <section className="flex gap-4 text-sm font-medium text-accent">
          {project.githubUrl ? <a href={project.githubUrl}>GitHub</a> : null}
          {project.apiDemoUrl ? (
            <a
              href={project.apiDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Try live API
            </a>
          ) : null}
          {project.liveUrl ? <a href={project.liveUrl}>Live demo</a> : null}
          {project.paperUrl ? <a href={project.paperUrl}>Read the dissertation</a> : null}
          {project.reportUrl ? (
            <a href={project.reportUrl} target="_blank" rel="noopener noreferrer">
              Test report
            </a>
          ) : null}
        </section>
        {project.apiDemoUrl ? (
          <p className="text-sm text-muted">
            Explore the deployed API in Swagger using the pre-filled demo credentials.
          </p>
        ) : null}
        {project.category === "project" && !project.githubUrl && !project.liveUrl ? (
          <p className="text-sm text-muted">Source not publicly available.</p>
        ) : null}
      </div>
      <SiteFooter />
    </>
  );
}
