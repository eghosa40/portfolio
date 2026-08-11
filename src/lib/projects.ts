export interface Project {
  slug: string;
  title: string;
  context?: string;
  year: number;
  category: "project" | "writing";
  blurb: string;
  techStack: string[];
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
  apiDemoUrl?: string;
  paperUrl?: string;
  reportUrl?: string;
  cover?: { src: string; alt: string };
  screenshots: { src: string; alt: string }[];
}

export const PROJECTS: Project[] = [
  {
    slug: "maja",
    title: "MAJA",
    context: "Autonomous Multi-Agent Job Application System",
    year: 2026,
    category: "project",
    blurb:
      "An autonomous multi-agent system that automates job applications end-to-end, from search to submission, with human-in-the-loop checkpoints.",
    techStack: [
      "Python",
      "LangGraph",
      "Playwright",
      "SQLite",
      "Flask",
      "Anthropic API (Haiku/Sonnet/Opus)",
      "Gemini 2.5 Flash-Lite",
    ],
    highlights: [
      "8 specialised agents coordinating the job application lifecycle",
      "Formal state machine governing lifecycle stages, with human-in-the-loop checkpoints before key actions",
      "CDP-based browser session reconnection for resilient automation",
      "Tiered LLM routing with cost guardrails, routing tasks to cheaper/faster models where appropriate",
      "Flask dashboard for monitoring and control",
      "Audit logging of agent actions",
      "1,300+ Pytest tests",
      "Deployed to AWS EC2 (t3.medium)",
    ],
    githubUrl: "https://github.com/eghosa40/maja",
    cover: {
      src: "/screenshots/maja/dashboard.png",
      alt: "MAJA dashboard mid-run — jobs at Discovered, Evaluated, and Reviewed stages with live pipeline status cards",
    },
    screenshots: [
      {
        src: "/screenshots/maja/pipeline-overview.png",
        alt: "MAJA dashboard home — pilot status cards and a recent-activity feed of jobs moving through the pipeline",
      },
      {
        src: "/screenshots/maja/checkpoint-approval.png",
        alt: "Human-in-the-loop checkpoint — approving the exact CV and cover letter by SHA-256 digest before MAJA continues the application",
      },
    ],
  },
  {
    slug: "ecommerce-platform",
    title: "E-Commerce REST API",
    context: "Spring Boot Backend",
    year: 2025,
    category: "project",
    blurb:
      "A Spring Boot backend for product, category, and cart management, with JWT authentication and role-based access control.",
    techStack: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "MySQL",
      "JPA/Hibernate",
      "JUnit5",
      "Mockito",
      "Docker",
      "Kubernetes",
    ],
    highlights: [
      "Full CRUD across five entities: Products, Categories, Users, Carts, and Cart Items",
      "24 REST endpoints across users, products, categories, and carts",
      "JWT-based authentication with role-based access control (ADMIN/USER)",
      "Service/Repository pattern with a DTO layer decoupling API contracts from persistence",
      "Global exception handling via @ControllerAdvice with structured error responses",
      "Unit and integration tests with JUnit5 and Mockito, using an H2 in-memory database",
      "Docker image and Kubernetes deployment manifests included",
    ],
    githubUrl: "https://github.com/eghosa40/spring-boot-rest-api",
    apiDemoUrl:
      "https://ecommerce-api-production-c8a5.up.railway.app/swagger-ui/index.html",
    reportUrl: "/reports/ecommerce-api-run.html",
    cover: {
      src: "/screenshots/ecommerce-platform/newman-summary.png",
      alt: "Newman test run dashboard — 7/7 requests and 14/14 assertions passing for the Register → Login → Category → Product → Cart → Cart Total flow",
    },
    screenshots: [
      {
        src: "/screenshots/ecommerce-platform/erd.png",
        alt: "Entity-relationship diagram — User, Category, Product, Cart, and Cart Item",
      },
      {
        src: "/screenshots/ecommerce-platform/architecture.svg",
        alt: "System architecture diagram for the E-Commerce REST API",
      },
      {
        src: "/screenshots/ecommerce-platform/login-jwt-response.png",
        alt: "Login response detail showing the issued JWT in the Authorization header and response body",
      },
      {
        src: "/screenshots/ecommerce-platform/unit-tests-passing.png",
        alt: "Terminal output of ./mvnw test — 3 JUnit5/Mockito tests passing, BUILD SUCCESS",
      },
    ],
  },
  {
    slug: "phishing-detection",
    title: "Phishing Email Detection",
    context: "Dissertation",
    year: 2025,
    category: "writing",
    blurb:
      "A machine learning dissertation comparing classical and transformer-based models for detecting phishing emails.",
    techStack: ["Python", "Scikit-learn", "Pandas", "HuggingFace (DistilBERT)"],
    highlights: [
      "Trained and evaluated models on a dataset of 18,634 emails",
      "Logistic Regression model: 95.4% accuracy, F1 score 0.942",
      "Fine-tuned DistilBERT on 1,000 samples: ~94-95% accuracy/recall",
      "Designed a FastAPI-based pipeline for serving predictions, documented as the dissertation's proposed deployment architecture",
    ],
    screenshots: [],
  },
  {
    slug: "alpine-vision",
    title: "Alpine Vision",
    year: 2024,
    category: "project",
    blurb:
      "A premium e-commerce frontend built to explore modern React UI patterns and component libraries.",
    techStack: [
      "React",
      "TypeScript",
      "TailwindCSS",
      "shadcn/ui",
      "Context API",
      "Framer Motion",
      "Vite",
    ],
    highlights: [
      "Frontend-only e-commerce experience with polished UI components",
      "State managed via React Context API",
      "Animations via Framer Motion",
      "Built with Vite for fast dev/build",
    ],
    githubUrl: "https://github.com/eghosa40/Alpine-Vision",
    liveUrl: "https://alpine-vision.vercel.app/",
    cover: {
      src: "/screenshots/alpine-vision/cover.jpg",
      alt: "Alpine Vision homepage hero — \"Elevate Your Vision\"",
    },
    screenshots: [
      {
        src: "/screenshots/alpine-vision/shop.jpg",
        alt: "Alpine Vision shop page — filterable grid of ski goggle products",
      },
      {
        src: "/screenshots/alpine-vision/product-detail.jpg",
        alt: "Alpine Vision product detail page for the Alpine Pro goggles",
      },
      {
        src: "/screenshots/alpine-vision/cart.jpg",
        alt: "Alpine Vision shopping cart with order summary",
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
