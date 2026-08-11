import Link from "next/link";
import type { Project } from "@/lib/projects";

function initials(title: string): string {
  return title
    .split(" ")
    .map((word) => word[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function ProjectCard({ project }: { project: Project }) {
  const cover = project.cover;

  return (
    <Link href={`/projects/${project.slug}`} className="flex flex-col gap-3">
      <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-tag-bg">
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={cover.src}
            alt={cover.alt}
            className="h-full w-full object-contain p-4"
          />
        ) : (
          <span className="text-3xl font-semibold text-muted">
            {initials(project.title)}
          </span>
        )}
      </div>

      <div>
        <span className="font-bold">{project.title}</span>
        {project.context ? (
          <span className="text-muted">, {project.context}</span>
        ) : null}
      </div>

      <div className="flex flex-wrap gap-2">
        {project.techStack.slice(0, 3).map((tech) => (
          <span
            key={tech}
            className="rounded-full bg-tag-bg px-3 py-1 text-xs text-foreground"
          >
            {tech}
          </span>
        ))}
      </div>
    </Link>
  );
}
