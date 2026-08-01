import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="fixed right-0 bottom-0 left-0 z-20 bg-footer-bg text-[0.75rem]">
      <div className="mx-auto max-w-(--container-page) px-4 pt-[9px] pb-[8px] text-center text-footer-text">
        © Copyright {new Date().getFullYear()} {site.fullName}. Built with{" "}
        <a
          href="https://nextjs.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-footer-link hover:text-theme hover:no-underline"
        >
          Next.js
        </a>
        , styled after the{" "}
        <a
          href="https://github.com/alshedivat/al-folio"
          target="_blank"
          rel="noopener noreferrer"
          className="text-footer-link hover:text-theme hover:no-underline"
        >
          al-folio
        </a>{" "}
        theme. Hosted by{" "}
        <a
          href="https://pages.github.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-footer-link hover:text-theme hover:no-underline"
        >
          GitHub Pages
        </a>
        .
      </div>
    </footer>
  );
}
