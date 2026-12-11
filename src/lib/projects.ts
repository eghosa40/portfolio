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
      "Anthropic, OpenAI, DeepSeek and Gemini APIs",
      "Pytest",
    ],
    highlights: [
      "Runs the full job application lifecycle: searches for roles, evaluates fit, drafts tailored materials, fills the form, and tracks the outcome",
      "Splits the work across 8 agents with defined inputs, outputs and ownership, so each one has a single job and a fixed contract with the others",
      "Governs every application through a formal state machine, from Discovered to Applied, with rules preventing invalid transitions. Letting agents call each other directly proved unreliable, so an orchestration layer now decides what happens next",
      "Pauses for human approval at the points that matter, including before anything is submitted, and resumes from the same checkpoint rather than starting over",
      "Automates the browser with Playwright, handling dynamic forms, dropdowns and file uploads, and reconnects to a live browser session so a paused application continues on the exact page it stopped at",
      "Tests against a local harness that simulates successful runs, checkpoints, broken forms and failures, backed by 2,000+ Pytest tests, so the system can be debugged without hammering real job sites",
      "Logs every agent decision and state change to a Flask dashboard, which is how most of the debugging actually happened",
      "Routes each stage to a model tier across four LLM providers, with per-run cost limits and every call logged",
    ],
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
      "Postman",
      "Docker",
    ],
    highlights: [
      "Full CRUD across five entities: Products, Categories, Users, Carts, and Cart Items",
      "24 REST endpoints across users, products, categories, and carts",
      "JWT-based authentication with role-based access control (ADMIN/USER)",
      "Service and Repository layers separating business logic from data access",
      "Global exception handling via @ControllerAdvice with structured error responses",
      "Unit tests with JUnit5, and all 24 endpoints verified in Postman across success, validation failure and unauthorised cases",
      "Containerised with Docker for consistent local environments",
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
      "JavaScript",
      "React Router",
      "TailwindCSS",
      "shadcn/ui",
      "Framer Motion",
      "Vite",
    ],
    highlights: [
      "Frontend-only e-commerce experience with polished UI components, deployed on Vercel",
      "Client-side routing with React Router, including a dynamic product page",
      "Live search, plus category filtering and sorting derived from state rather than stored copies",
      "Cart shared across pages through React Context and a custom useCart hook, with immutable updates and localStorage so it survives page reloads",
      "Animations via Framer Motion, built with Vite",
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
