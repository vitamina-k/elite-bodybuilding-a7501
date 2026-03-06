/*
 * SECCIÓN CREDENCIALES — "EL CACHÉ"
 * Brutalismo: bloque con borde amarillo grueso, grid asimétrico 60/40
 * Imagen de competición a la derecha, credenciales a la izquierda
 */

import { useEffect, useRef } from "react";

const logros = [
  { icon: "🏆", titulo: "Campeón de España IFBB", desc: "Categoría Classic Physique — 2019, 2021" },
  { icon: "🌍", titulo: "IFBB Pro Card", desc: "Federación Internacional de Culturismo y Fitness" },
  { icon: "🎓", titulo: "Grado en Ciencias del Deporte", desc: "Universidad Politécnica de Madrid" },
  { icon: "📋", titulo: "Nutrición Deportiva Avanzada", desc: "Certificación ISSN — International Society of Sports Nutrition" },
  { icon: "💉", titulo: "Preparador Físico Certificado", desc: "NSCA-CSCS — Certified Strength & Conditioning Specialist" },
  { icon: "📹", titulo: "+200 Atletas Preparados", desc: "Desde amateur hasta competición nacional e internacional" },
];

export default function CredencialesSection() {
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
      id="credenciales"
      ref={sectionRef}
      style={{
        background: "#000000",
        borderTop: "4px solid #FFFF00",
        borderBottom: "4px solid #FFFF00",
        padding: "6rem 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background number */}
      <div className="brut-section-number">01</div>

      <div className="container">
        {/* Section label */}
        <div className="brut-label reveal" style={{ marginBottom: "1rem" }}>
          ▶ Sección 01 — El Caché
        </div>

        {/* Main grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "4rem",
          }}
          className="lg-grid-credentials"
        >
          {/* Left: Headline + credentials */}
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
                marginBottom: "0.5rem",
              }}
            >
              NUESTRAS
              <br />
              <span style={{ color: "#FFFF00" }}>CREDENCIALES,</span>
              <br />
              TU GARANTÍA
            </h2>

            <p
              className="reveal"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "1.1rem",
                color: "#AAAAAA",
                marginTop: "1.5rem",
                marginBottom: "3rem",
                maxWidth: "560px",
                lineHeight: "1.6",
                textTransform: "uppercase",
                letterSpacing: "0.04em",
              }}
            >
              No somos influencers con filtros. Somos profesionales cualificados
              con títulos reales, competiciones ganadas y resultados documentados.
            </p>

            {/* Credentials grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "1.5rem",
              }}
            >
              {logros.map((logro, i) => (
                <div
                  key={i}
                  className="reveal"
                  style={{
                    border: "3px solid rgba(255,255,0,0.4)",
                    padding: "1.5rem",
                    background: "rgba(255,255,0,0.03)",
                    transition: "border-color 0.15s, background 0.15s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = "#FFFF00";
                    (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,0,0.07)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,0,0.4)";
                    (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,0,0.03)";
                  }}
                >
                  <div style={{ fontSize: "1.8rem", marginBottom: "0.75rem" }}>{logro.icon}</div>
                  <div
                    style={{
                      fontFamily: "'Oswald', sans-serif",
                      fontWeight: 600,
                      fontSize: "1rem",
                      textTransform: "uppercase",
                      color: "#FFFF00",
                      marginBottom: "0.4rem",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {logro.titulo}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontSize: "0.9rem",
                      color: "#888888",
                      lineHeight: "1.4",
                    }}
                  >
                    {logro.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Competition image */}
          <div
            className="reveal"
            style={{
              display: "none",
            }}
            id="credentials-image-col"
          >
            <div
              style={{
                border: "4px solid #FFFF00",
                overflow: "hidden",
                height: "100%",
                minHeight: "500px",
                position: "relative",
              }}
            >
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663410040610/Qz9MeZogJgR98ri99TjvVj/competition-stage-HkoAKEYYcvZPfizEKqqFUU.webp"
                alt="Culturista en competición"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "top center",
                  filter: "contrast(1.1) brightness(0.9)",
                }}
              />
              {/* Overlay label */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  background: "rgba(0,0,0,0.85)",
                  borderTop: "3px solid #FFFF00",
                  padding: "1rem 1.5rem",
                }}
              >
                <div
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    fontWeight: 700,
                    fontSize: "1.1rem",
                    textTransform: "uppercase",
                    color: "#FFFF00",
                  }}
                >
                  Campeón de España IFBB
                </div>
                <div
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: "0.85rem",
                    color: "#888888",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                  }}
                >
                  Classic Physique · 2019 & 2021
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .lg-grid-credentials {
            grid-template-columns: 3fr 2fr !important;
          }
          #credentials-image-col {
            display: block !important;
          }
        }
      `}</style>
    </section>
  );
}
