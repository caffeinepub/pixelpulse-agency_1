import { Button } from "@/components/ui/button";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Team", href: "#team" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-header" : "border-b border-pp-border"
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-[72px]">
          {/* Logo */}
          <a href="/#" className="flex items-center gap-2" data-ocid="nav.link">
            <span
              className="font-heading font-800 text-xl lg:text-2xl tracking-tight"
              style={{ color: "#1a2340" }}
            >
              Pixel<span style={{ color: "#2563eb" }}>Pulse</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                data-ocid="nav.link"
                className="text-sm font-medium text-gray-600 hover:text-[#2563eb] transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right side */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+919876543210"
              className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-[#1a2340] transition-colors"
            >
              <Phone size={13} />
              +91 98765 43210
            </a>
            <Button
              asChild
              size="sm"
              className="bg-[#1a2340] hover:bg-[#2563eb] text-white rounded-sm px-5 transition-colors duration-200"
              data-ocid="nav.primary_button"
            >
              <a href="#contact">Let&apos;s Talk</a>
            </Button>
          </div>

          {/* Hamburger */}
          <button
            type="button"
            className="lg:hidden p-2 text-gray-700"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-pp-border shadow-md py-4">
          <div className="container mx-auto px-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-gray-700 hover:text-[#2563eb] py-1 transition-colors"
                onClick={() => setMobileOpen(false)}
                data-ocid="nav.link"
              >
                {link.label}
              </a>
            ))}
            <a href="tel:+919876543210" className="text-sm text-gray-500 py-1">
              +91 98765 43210
            </a>
            <Button
              type="button"
              size="sm"
              className="bg-[#1a2340] hover:bg-[#2563eb] text-white rounded-sm w-fit px-5 mt-1"
              onClick={() => {
                setMobileOpen(false);
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Let&apos;s Talk
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
