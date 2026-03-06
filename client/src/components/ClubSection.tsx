/*
 * SECCIÓN CLUB PRIVADO — "EL CLUB PRIVADO"
 * Brutalismo: fondo negro con efecto de brillo sutil en amarillo, grid diferente
 * Sensación de exclusividad y acceso VIP
 */

import { useEffect, useRef } from "react";

const beneficios = [
  {
    icon: "🎓",
    titulo: "Seminarios Exclusivos",
    desc: "Acceso a workshops mensuales con los mejores profesionales del sector. Nutrición avanzada, farmacología deportiva, posing.",
  },
  {
    icon: "💊",
    titulo: "Descuentos en Suplementación",
    desc: "Hasta un 30% de descuento en marcas seleccionadas. Solo productos que nosotros usamos y recomendamos.",
  },
  {
    icon: "🔒",
    titulo: "Comunidad Cerrada",
    desc: "Grupo privado con atletas de élite. Comparte, aprende y compite en un entorno de alto rendimiento.",
  },
  {
    icon: "📚",
    titulo: "Contenido Avanzado",
    desc: "Guías de preparación para competición, protocolos de peak week, estrategias de offseason. Material que no encontrarás en ningún otro sitio.",
  },
  {
    icon: "🏋️",
    titulo: "Acceso Prioritario",
    desc: "Plazas limitadas en cada convocatoria. Los miembros del Club tienen prioridad absoluta para nuevas plazas de asesoría.",
  },
  {
    icon: "🤝",
    titulo: "Networking de Élite",
    desc: "Conecta con otros atletas, preparadores y profesionales del sector. Las mejores oportunidades vienen de las mejores conexiones.",
  },
];

export default function ClubSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal, .reveal-left").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 80);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="club"
      ref={sectionRef}
      style={{
        background: "#000000",
        borderTop: "4px solid #FFFF00",
        padding: "6rem 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Glow effect */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "600px",
          height: "600px",
          background: "radial-gradient(circle, rgba(255,255,0,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Background number */}
      <div className="brut-section-number">04</div>

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        {/* Label */}
        <div className="brut-label reveal" style={{ marginBottom: "1rem" }}>
          ▶ Sección 04 — Club Privado
        </div>

        {/* Top section: headline + CTA */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "3rem",
            marginBottom: "4rem",
            alignItems: "center",
          }}
          className="club-top-grid"
        >
          <div>
            <h2
              className="reveal"
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(2.5rem, 6vw, 5.5rem)",
                textTransform: "uppercase",
                lineHeight: "0.92",
                color: "#FFFFFF",
                marginBottom: "1.5rem",
              }}
            >
              ¿QUIERES MÁS?
              <br />
              <span style={{ color: "#FFFF00" }}>ÚNETE AL</span>
              <br />
              CLUB PRIVADO
            </h2>

            <p
              className="reveal"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "1.1rem",
                color: "#AAAAAA",
                lineHeight: "1.6",
                textTransform: "uppercase",
                letterSpacing: "0.04em",
                maxWidth: "500px",
              }}
            >
              Para los que no se conforman con el plan estándar. El Club Privado
              es el siguiente nivel. Acceso exclusivo, comunidad de élite y
              contenido que no existe en ningún otro lugar.
            </p>
          </div>

          {/* VIP card */}
          <div
            className="reveal"
            style={{
              border: "4px solid #FFFF00",
              padding: "3rem",
              background: "rgba(255,255,0,0.04)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 600,
                fontSize: "0.75rem",
                textTransform: "uppercase",
                letterSpacing: "0.25em",
                color: "#FFFF00",
                marginBottom: "1rem",
              }}
            >
              ★ Acceso Exclusivo ★
            </div>

            <div
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(1.8rem, 4vw, 3rem)",
                textTransform: "uppercase",
                color: "#FFFFFF",
                lineHeight: 1.1,
                marginBottom: "0.5rem",
              }}
            >
              CLUB PRIVADO
            </div>

            <div
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "1rem",
                color: "#888888",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: "2rem",
              }}
            >
              Plazas muy limitadas
            </div>

            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: "0.25rem", marginBottom: "2rem" }}>
              <span
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontWeight: 700,
                  fontSize: "3rem",
                  color: "#FFFF00",
                  lineHeight: 1,
                }}
              >
                49€
              </span>
              <span
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: "1rem",
                  color: "#666666",
                  textTransform: "uppercase",
                }}
              >
                / mes
              </span>
            </div>

            <button
              onClick={() => {
                const el = document.getElementById("contacto");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="brut-btn"
              style={{ width: "100%", fontSize: "1.1rem" }}
            >
              Solicitar Acceso →
            </button>

            <p
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "0.8rem",
                color: "#555555",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginTop: "1rem",
              }}
            >
              Compatible con cualquier plan de asesoría
            </p>
          </div>
        </div>

        {/* Benefits grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {beneficios.map((b, i) => (
            <div
              key={i}
              className="reveal"
              style={{
                borderLeft: "4px solid rgba(255,255,0,0.4)",
                paddingLeft: "1.5rem",
                paddingTop: "0.5rem",
                paddingBottom: "0.5rem",
                transition: "border-color 0.15s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "#FFFF00";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,0,0.4)";
              }}
            >
              <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>{b.icon}</div>
              <div
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontWeight: 600,
                  fontSize: "1rem",
                  textTransform: "uppercase",
                  color: "#FFFFFF",
                  marginBottom: "0.5rem",
                  letterSpacing: "0.05em",
                }}
              >
                {b.titulo}
              </div>
              <div
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: "0.9rem",
                  color: "#777777",
                  lineHeight: "1.5",
                }}
              >
                {b.desc}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .club-top-grid {
            grid-template-columns: 3fr 2fr !important;
          }
        }
      `}</style>
    </section>
  );
}
