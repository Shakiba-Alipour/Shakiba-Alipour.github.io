/* ============================================================
Responsibilities:
  - Sticky navigation bar at the top of the page
  - Transparent at top, solid + shadow after scrolling
  - Active link highlighting based on scroll position
  - Collapsible mobile menu (hamburger)
  - Smooth scroll to sections on link click
 ============================================================ */

import { useState, useEffect, useCallback } from "react";
import { navLinks } from "../../data/navigation";
import Logo from "../../assets/logos/Logo.svg";
import { siteConfig } from "../../data/siteConfig";
import SocialAccounts from "../ui/SocialAccounts";

/* ------------------------------------------------------------
Types
activeSection is the id of the section currently in view
e.g. "about", "projects", "contact"
------------------------------------------------------------*/
interface NavbarProps {
  activeSection: string;
}

// ------------------------------------------------------------
// Inner component — a single nav link
// Extracted to avoid repeating the same className logic 7 times
// ------------------------------------------------------------
interface NavItemProps {
  href: string;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

function NavItem({ href, label, isActive, onClick }: NavItemProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`relative text-sm font-medium tracking-wide transition-colors duration-200
  ${
    isActive
      ? "text-primary-700 after:scale-x-100"
      : "text-text-secondary after:scale-x-0 hover:text-primary-700 hover:after:scale-x-100"
  }
  md:after:absolute md:after:bottom-0 md:after:left-0 md:after:h-0.5 md:after:w-full
  md:after:origin-left md:after:bg-primary-700 md:after:transition-transform
  md:after:duration-200`}
    >
      {label}
    </a>
  );
}

function DownloadResumeButton({ styles = "" }) {
  return (
    <a
      href={siteConfig.cvPath}
      target="_blank"
      rel="noopener noreferrer"
      className={`hidden md:flex items-center justify-center gap-1.5
        text-sm font-medium text-text-secondary
        transition-colors duration-200
        hover:text-primary-700 ${styles}`}
    >
      <span>My CV</span>

      <svg
        stroke="currentColor"
        fill="currentColor"
        strokeWidth="0"
        viewBox="0 0 20 20"
        aria-hidden="true"
        height="1em"
        width="1em"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fillRule="evenodd"
          d="M5.22 14.78a.75.75 0 0 0 1.06 0l7.22-7.22v5.69a.75.75 0 0 0 1.5 0v-7.5a.75.75 0 0 0-.75-.75h-7.5a.75.75 0 0 0 0 1.5h5.69l-7.22 7.22a.75.75 0 0 0 0 1.06Z"
          clipRule="evenodd"
        />
      </svg>
    </a>
  );
}

// ------------------------------------------------------------
// Main Navbar component
// ------------------------------------------------------------
export default function Navbar({ activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 20);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Close mobile menu when a link is clicked
  function handleNavClick() {
    setIsMobileMenuOpen(false);
  }

  return (
    <header
      className={`
        fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-10
        ${
          isScrolled
            ? "bg-surface shadow-sm border-b border-border py-3"
            : "bg-transparent py-5"
        }
      `}
    >
      <nav className="px-6 flex items-center justify-between">
        {/* ---- Logo / Name ---- */}
        {/* Clicking the name scrolls back to the top of the page */}

        <a
          href="#hero"
          className="flex flex-row items-center font-display text-lg text-primary align-middle
                     hover:text-primary-700 transition-colors duration-200"
        >
          <img src={Logo} className="max-w-14 max-h-14 px-2" />
          {siteConfig.name}
        </a>

        {/* Download my resume button in desktop devices*/}
        <DownloadResumeButton styles="col-span-3" />

        {/* ---- Desktop Navigation ---- */}
        {/* Hidden on mobile (hidden), shown as flex row on md+ screens (md:flex) */}
        <span className="max-w-fit flex flex-row">
          <div className="hidden md:flex items-center gap-3 col-span-1">
            {navLinks.map((link) => (
              <NavItem
                key={link.href}
                href={link.href}
                label={link.label}
                // Strip the "#" from "#about" to compare with "about"
                isActive={activeSection === link.href.replace("#", "")}
                onClick={handleNavClick}
              />
            ))}
          </div>

          <span className="hidden md:flex w-px h-8 bg-text-subtle mx-3" />

          <SocialAccounts styles="hidden md:flex" />
        </span>

        {/* ---- Hamburger Button (mobile only) ---- */}
        {/* Visible only on small screens (md:hidden) */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 text-text-secondary
                     hover:text-primary-700 transition-colors"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          {/* Three lines that animate to an X when open */}
          <span
            className={`block h-0.5 w-6 bg-current transition-transform duration-300 mt-4
              ${isMobileMenuOpen ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 bg-current transition-opacity duration-300
              ${isMobileMenuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 bg-current transition-transform duration-300
              ${isMobileMenuOpen ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </nav>

      {/* ---- Mobile Menu Dropdown ---- */}
      {/* Slides down when isMobileMenuOpen is true */}
      <div
        className={`
          md:hidden overflow-hidden transition-all duration-300 ease-in-out
          ${isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}
          bg-surface border-t border-border
        `}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <NavItem
              key={link.href}
              href={link.href}
              label={link.label}
              isActive={activeSection === link.href.replace("#", "")}
              onClick={handleNavClick}
            />
          ))}
        </div>

        <div className="mb-4 h-px bg-border max-w-6xl mx-auto px-6" />

        <div className="max-w-6xl mx-auto px-6 flex flex-row gap-4 w-full justify-between">
          <DownloadResumeButton styles="!flex justify-start" />
          <SocialAccounts />
        </div>
      </div>
    </header>
  );
}
