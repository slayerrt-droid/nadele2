import Link from "next/link";

const links = [
  { href: "/", label: "Overview" },
  { href: "/run", label: "Run" },
  { href: "/report", label: "Report" },
];

export function NavBar() {
  return (
    <header className="border-b border-black/10 bg-white/85 backdrop-blur-md dark:border-white/15 dark:bg-black/75">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-sm font-semibold tracking-wide">
          RunPro Dual GPS Watch
        </Link>
        <nav className="flex items-center gap-2">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 text-sm text-neutral-700 transition hover:bg-black/5 dark:text-neutral-200 dark:hover:bg-white/10"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
