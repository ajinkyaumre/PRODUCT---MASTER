

import Link from "next/link";

const navigationLinks = [
  { name: "Home", href: "/" },
  { name: "How It Works", href: "/how-it-works" },
  { name: "Explore Courses", href: "/courses" },
  { name: "About", href: "/about" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">

        {/* Website branding */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-700 text-lg font-bold text-white">
            S
          </div>

          <span className="text-lg font-bold tracking-tight text-slate-900">
            Skill-to-Job
            <span className="text-blue-700"> Translator</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navigationLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-700"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Primary action */}
        <div className="hidden md:block">
          <Link
            href="/profile"
            className="rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile navigation fallback */}
        <div className="md:hidden">
          <Link
            href="/courses"
            className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white"
          >
            Explore
          </Link>
        </div>

      </div>
    </header>
  );
}
