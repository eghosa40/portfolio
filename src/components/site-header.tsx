import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-3xl items-center justify-between px-6 py-8">
      <Link href="/" className="text-lg font-semibold tracking-tight">
        E<span className="text-muted">•••</span>E
      </Link>
      <nav className="flex gap-6 text-sm">
        <Link href="/#work" className="hover:text-accent">
          Work
        </Link>
        <Link href="/#about" className="hover:text-accent">
          About
        </Link>
      </nav>
    </header>
  );
}
