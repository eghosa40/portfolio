import { PROJECTS } from "@/lib/projects";
import { ProjectCard } from "@/components/project-card";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const PROFILE = {
  name: "Eghosa",
  email: "eghosa.edoghogho@outlook.com",
  statusLines: [
    "Software Engineering graduate — Liverpool Hope University",
    "Based in Manchester, UK · Open to backend & full-stack roles",
  ],
  positioning:
    "BEng Software Engineering graduate building backend and full-stack systems — from a multi-agent job application platform to production-style Spring Boot APIs.",
  bio: [
    "I'm Eghosa, a software engineer in Manchester. Give me a backend problem and I'm happy: I like designing the API, arguing with myself about the data model, and finding the edge case that would have broken it in production.",
    "The rest of the time I'm filming something, watching football, or getting outplayed at chess.",
  ],
};

export default function Home() {
  const work = PROJECTS.filter((project) => project.category === "project");
  const writing = PROJECTS.filter((project) => project.category === "writing");

  return (
    <>
      <SiteHeader />
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-24 px-6 pb-24">
        <section className="flex flex-col items-start justify-between gap-6 pt-8 sm:flex-row">
          <div className="flex max-w-md flex-col gap-4">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Hello!
              <br />
              I&apos;m {PROFILE.name}.
            </h1>
            <p className="max-w-sm text-muted">{PROFILE.positioning}</p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="w-fit rounded-full bg-foreground px-5 py-2 text-sm font-medium text-white transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              Let&apos;s Chat
            </a>
          </div>
          <div className="flex flex-col gap-1 text-sm text-muted sm:text-right">
            {PROFILE.statusLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </section>

        <section id="work" className="flex flex-col gap-8">
          <h2 className="text-xl font-semibold">Work</h2>
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2">
            {work.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>

        {writing.length > 0 ? (
          <section className="flex flex-col gap-8">
            <h2 className="text-xl font-semibold">Research &amp; Writing</h2>
            <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2">
              {writing.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </section>
        ) : null}

        <section id="about" className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold">About</h2>
          <div className="flex max-w-xl flex-col gap-4 text-muted">
            {PROFILE.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>
      </div>
      <SiteFooter />
    </>
  );
}
