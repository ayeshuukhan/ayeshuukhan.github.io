import { useState } from "react";
import ThemeControls from "./ThemeControls";

const links = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Technical Skills", href: "#skills" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 py-6 bg-background/80 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 relative">
        <div className="hidden xl:block absolute right-6 top-1/2 -translate-y-1/2">
          <ThemeControls />
        </div>
        <div className="hidden md:flex items-center justify-center gap-0">
          {links.map((link, i) => (
            <span key={link.href} className="flex items-center">
              <a
                href={link.href}
                className="nav-link px-4 py-1"
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  link.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
              >
                {link.label}
              </a>
              {i < links.length - 1 && (
                <span className="text-foreground/20 text-xs">|</span>
              )}
            </span>
          ))}
        </div>

        <div className="hidden md:flex xl:hidden justify-center mt-4">
          <ThemeControls />
        </div>

        <div className="md:hidden flex items-center justify-between">
          <button onClick={() => setOpen(!open)} aria-expanded={open} className="nav-link">
            {open ? "Close" : "Menu"}
          </button>
          <ThemeControls />
        </div>

        {/* Always in the page so it can slide. "invisible" keeps a closed menu out of reach. */}
        <div
          className={`md:hidden grid transition-[grid-template-rows,visibility] duration-300 ease-out motion-reduce:transition-none ${
            open ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <div className="flex flex-col items-center gap-4 pt-6">
              {links.map((link, i) => (
                <span
                  key={link.href}
                  style={{ transitionDelay: open ? `${i * 40}ms` : "0ms" }}
                  className={`transition-all duration-300 motion-reduce:transition-none ${
                    open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
                  }`}
                >
                  <a
                    href={link.href}
                    className="nav-link"
                    onClick={() => setOpen(false)}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      link.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                  >
                    {link.label}
                  </a>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
