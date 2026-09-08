const PROFILE = {
  email: "eghosa.edoghogho@outlook.com",
  github: "https://github.com/eghosa40",
  linkedin: "https://linkedin.com/in/eghosa-edoghogho",
};

export function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-3xl px-6 py-8">
      <div className="border-t border-border pt-6 flex items-center justify-between text-sm">
        <p className="text-muted">© {new Date().getFullYear()} Eghosa Edoghogho</p>
        <div className="flex gap-6">
          <a href={`mailto:${PROFILE.email}`} className="hover:text-accent">
            Email
          </a>
          <a href={PROFILE.linkedin} className="hover:text-accent">
            LinkedIn
          </a>
          <a href={PROFILE.github} className="hover:text-accent">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
