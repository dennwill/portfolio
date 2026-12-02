import { FaGithub, FaLinkedinIn } from "react-icons/fa6";

const socials = [
  { label: "github", href: "https://github.com/dennwill", icon: FaGithub },
  { label: "linkedin", href: "https://www.linkedin.com/in/dennis-william-a89a8015b/", icon: FaLinkedinIn },
];

export default function Footers() {
  return (
    <footer className="border-t border-border px-4 sm:px-6">
      <div className="mx-auto flex max-w-[1290px] flex-col gap-8 py-10 text-sm font-light md:flex-row md:items-center md:justify-between md:py-12">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-8">
          <span>© 2026 Dennis William</span>
          <a
            href="mailto:denniswilliam1419@gmail.com"
            className="break-all text-foreground transition-colors duration-150 hover:text-coral"
          >
            denniswilliam1419@gmail.com
          </a>
        </div>

        <nav aria-label="Social links" className="flex gap-6">
          {socials.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 transition-colors duration-150 hover:text-foreground"
            >
              <Icon aria-hidden="true" size={16} />
              {label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
