import Link from "next/link";
import type { Project } from "@/lib/projects";

function EcommerceApiCover() {
  return (
    <div className="ecommerce-api-cover" aria-hidden="true">
      <div className="ecommerce-api-panel">
        <div className="ecommerce-api-panel-header">
          <div className="ecommerce-api-window-controls">
            <span />
            <span />
            <span />
          </div>
          <span className="ecommerce-api-host">products-api</span>
          <span className="ecommerce-api-live">
            <i />
            Live
          </span>
        </div>

        <div className="ecommerce-api-request">
          <span className="ecommerce-api-method">GET</span>
          <span className="ecommerce-api-route">/products</span>
          <span className="ecommerce-api-status">200 OK</span>
        </div>

        <div className="ecommerce-api-response">
          <div className="ecommerce-api-lines" aria-hidden="true">
            <span>1</span>
            <span>2</span>
            <span>3</span>
            <span>4</span>
            <span>5</span>
            <span>6</span>
            <span>7</span>
            <span>8</span>
            <span>9</span>
          </div>
          <pre>{`[
  {
    "id": 1,
    "name": "Product",
    "basePrice": 129.99,
    "stock": 24,
    "categoryId": 3
  }
]`}</pre>
        </div>

        <div className="ecommerce-api-stack">
          <span>Spring Boot</span>
          <span>Spring Security</span>
          <span>MySQL</span>
        </div>
      </div>
    </div>
  );
}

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
  const isEcommerceApi = project.slug === "ecommerce-platform";

  return (
    <Link href={`/projects/${project.slug}`} className="flex flex-col gap-3">
      <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-tag-bg">
        {isEcommerceApi ? (
          <EcommerceApiCover />
        ) : cover ? (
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
