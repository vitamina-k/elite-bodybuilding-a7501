/*
 * SECCIÓN MÉTODO — "FILOSOFÍA DE SEGUIMIENTO"
 * Brutalismo: fondo ligeramente distinto (#0a0a0a), pilares en grid con números grandes
 * Imagen de entrenamiento como fondo parcial
 */

import { useEffect, useRef } from "react";

const pilares = [
  {
    num: "01",
    titulo: "Ajustes Semanales Obligatorios",
    desc: "Cada semana revisamos tu progreso y ajustamos nutrición y entrenamiento. Sin excepciones. Sin semanas perdidas.",
    icon: "⚡",
  },
  {
    num: "02",
    titulo: "Contacto Directo 24/7",
    desc: "WhatsApp y Telegram disponibles. Dudas, problemas, emergencias. Estamos ahí cuando el hierro pesa más.",
    icon: "📱",
  },
  {
    num: "03",
    titulo: "Corrección Técnica por Vídeo",
    desc: "Envías tu vídeo, nosotros analizamos cada repetición. Técnica perfecta o lo repetimos. Sin lesiones por ignorancia.",
    icon: "🎥",
  },
  {
    num: "04",
    titulo: "Nutrición Individualizada",
    desc: "No hay plantillas. Cada macronutriente calculado para tu metabolismo, tu objetivo y tu momento de temporada.",
    icon: "🥩",
  },
];

export default function MetodoSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal, .reveal-left").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 100);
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
      id="metodo"
      ref={sectionRef}
      style={{
        background: "#050505",
        padding: "6rem 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background image — right side */}
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          bottom: 0,
          width: "45%",
          backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663410040610/Qz9MeZogJgR98ri99TjvVj/hero-training-3WqxLzv4ip7nepobzh8PoC.webp)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.18,
        }}
        className="metodo-bg-img"
      />

      {/* Background number */}
      <div className="brut-section-number">02</div>

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        {/* Label */}
        <div className="brut-label reveal" style={{ marginBottom: "1rem" }}>
          ▶ Sección 02 — El Método
        </div>

        {/* Headline */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "1rem",
            marginBottom: "4rem",
          }}
          className="metodo-headline-grid"
        >
          <h2
            className="reveal"
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(2.5rem, 6vw, 5.5rem)",
              textTransform: "uppercase",
              lineHeight: "0.92",
              color: "#FFFFFF",
            }}
          >
            NUESTRO MÉTODO:
            <br />
            <span style={{ color: "#FFFF00" }}>NO ES UN PDF,</span>
            <br />
            ES UN COMPROMISO
          </h2>

          <p
            className="reveal"
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: "1.1rem",
              color: "#AAAAAA",
              maxWidth: "500px",
              lineHeight: "1.6",
              textTransform: "uppercase",
              letterSpacing: "0.04em",
              alignSelf: "flex-end",
            }}
          >
            Cada atleta que trabaja con nosotros recibe atención personalizada,
            real y constante. No hay descanso. No hay excusas. Solo resultados.
          </p>
        </div>

        {/* Pillars grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "0",
          }}
        >
          {pilares.map((pilar, i) => (
            <div
              key={i}
              className="reveal"
              style={{
                borderTop: "4px solid #FFFF00",
                borderRight: i < pilares.length - 1 ? "1px solid rgba(255,255,0,0.2)" : "none",
                padding: "2.5rem 2rem",
                position: "relative",
                background: "rgba(255,255,0,0.01)",
                transition: "background 0.15s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,0,0.05)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,0,0.01)";
              }}
            >
              {/* Big number */}
              <div
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontWeight: 700,
                  fontSize: "4rem",
                  color: "rgba(255,255,0,0.12)",
                  lineHeight: 1,
                  position: "absolute",
                  top: "1rem",
                  right: "1rem",
                }}
              >
                {pilar.num}
              </div>

              <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>{pilar.icon}</div>

              <h3
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontWeight: 700,
                  fontSize: "1.3rem",
                  textTransform: "uppercase",
                  color: "#FFFF00",
                  marginBottom: "1rem",
                  lineHeight: "1.2",
                }}
              >
                {pilar.titulo}
              </h3>

              <p
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: "0.95rem",
                  color: "#888888",
                  lineHeight: "1.6",
                }}
              >
                {pilar.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA bar */}
        <div
          className="reveal"
          style={{
            marginTop: "4rem",
            border: "4px solid #FFFF00",
            padding: "2.5rem 3rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "2rem",
            background: "rgba(255,255,0,0.03)",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
                textTransform: "uppercase",
                color: "#FFFFFF",
                lineHeight: 1.1,
              }}
            >
              ¿Listo para el compromiso real?
            </div>
            <div
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "1rem",
                color: "#888888",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginTop: "0.5rem",
              }}
            >
              Sin contratos trampa. Sin permanencias. Solo resultados.
            </div>
          </div>
          <button
            onClick={() => {
              const el = document.getElementById("planes");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="brut-btn"
            style={{ whiteSpace: "nowrap" }}
          >
            Ver Planes →
          </button>
        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .metodo-headline-grid {
            grid-template-columns: 1fr 1fr !important;
            align-items: end;
          }
          .metodo-bg-img {
            display: block;
          }
        }
        @media (max-width: 1023px) {
          .metodo-bg-img {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
