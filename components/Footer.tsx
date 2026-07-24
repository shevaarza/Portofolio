import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-ink dark:bg-[#08131F] py-8">
      <div className="mx-auto max-w-5xl px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
        <p className="text-sm text-cloud/60">
          &copy; {new Date().getFullYear()} {profile.name}. Built with Next.js &amp; Tailwind CSS.
        </p>
        <a
          href="#top"
          className="text-sm text-cloud/60 hover:text-sky-mid transition-colors"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
