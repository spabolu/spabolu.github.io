import { ScrollProgress } from "@/components/scroll-progress";
import { ThemeToggle } from "@/components/theme-toggle";

export function Navbar() {
  return (
    <header>
      <nav className="fixed top-0 right-0 left-0 z-20 h-[57px] border-b border-divider bg-bg opacity-95">
        <div className="mx-auto flex h-full max-w-(--container-page) items-center justify-end px-4">
          <ul className="flex flex-nowrap items-center gap-1">
            <li>
              <a
                href="/"
                aria-current="page"
                className="block px-2 py-2 font-bold text-theme no-underline hover:text-hover"
              >
                about
              </a>
            </li>
            <li className="flex items-center">
              <ThemeToggle />
            </li>
          </ul>
        </div>
      </nav>
      <ScrollProgress />
    </header>
  );
}
