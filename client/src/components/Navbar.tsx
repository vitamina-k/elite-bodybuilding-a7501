/*
 * NAVBAR — CULTURISMO DE ÉLITE
 * Brutalismo: fondo negro, borde inferior amarillo, tipografía Oswald uppercase
 * Sticky en desktop, hamburger en mobile
 */

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#credenciales", label: "El Caché" },
  { href: "#metodo", label: "Método" },
  { href: "#planes", label: "Planes" },
  { href: "#club", label: "Club Privado" },
  { href: "#transformaciones", label: "Resultados" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all"
      style={{
        background: scrolled ? "#000000" : "rgba(0,0,0,0.85)",
        borderBottom: "3px solid #FFFF00",
        backdropFilter: "blur(4px)",
      }}
    >
      <div className="container flex items-center justify-between py-3">
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          style={{
            fontFamily: "'Oswald', sans-serif",
            fontWeight: 700,
            fontSize: "1.4rem",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            color: "#FFFF00",
            textDecoration: "none",
          }}
        >
          ÉLITE<span style={{ color: "#FFFFFF" }}>BODY</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLink(e, link.href)}
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 600,
                fontSize: "0.9rem",
                textTransform: "uppercase",
                letterSpacing: "0.15em",
                color: "#CCCCCC",
                textDecoration: "none",
                transition: "color 0.1s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#FFFF00")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#CCCCCC")}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#planes"
            onClick={(e) => handleLink(e, "#planes")}
            className="brut-btn"
            style={{ fontSize: "0.85rem", padding: "0.6rem 1.5rem" }}
          >
            Empieza Ya
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          style={{ color: "#FFFF00", background: "none", border: "none" }}
          aria-label="Menú"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          style={{
            background: "#000000",
            borderTop: "2px solid #FFFF00",
            padding: "1.5rem",
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLink(e, link.href)}
              style={{
                display: "block",
                fontFamily: "'Oswald', sans-serif",
                fontWeight: 600,
                fontSize: "1.3rem",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "#FFFFFF",
                textDecoration: "none",
                padding: "0.75rem 0",
                borderBottom: "1px solid rgba(255,255,0,0.2)",
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#planes"
            onClick={(e) => handleLink(e, "#planes")}
            className="brut-btn"
            style={{ marginTop: "1rem", display: "block", textAlign: "center" }}
          >
            Empieza Ya
          </a>
        </div>
      )}
    </nav>
  );
}
