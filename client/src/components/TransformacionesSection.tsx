/*
 * SECCIÓN TRANSFORMACIONES — "PRUEBA DE HIERRO"
 * Brutalismo: galería en mosaico sin espacios, bordes amarillos gruesos
 * Imágenes antes/después en blanco y negro, sin filtros artísticos
 */

import { useEffect, useRef } from "react";

// Usando imágenes de Unsplash de atletas en blanco y negro para simular transformaciones
const transformaciones = [
  {
    nombre: "Carlos M.",
    duracion: "6 meses",
    resultado: "+18kg músculo",
    antes: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=500&fit=crop&q=80&grayscale",
    despues: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=500&fit=crop&q=80&grayscale",
    plan: "Plan Avanzado",
  },
  {
    nombre: "Marcos R.",
    duracion: "12 meses",
    resultado: "Campeón Regional",
    antes: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&h=500&fit=crop&q=80&grayscale",
    despues: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=500&fit=crop&q=80&grayscale",
    plan: "Plan Competición",
  },
  {
    nombre: "David L.",
    duracion: "4 meses",
    resultado: "-22kg grasa",
    antes: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=400&h=500&fit=crop&q=80&grayscale",
    despues: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&h=500&fit=crop&q=80&grayscale",
    plan: "Plan Básico",
  },
  {
    nombre: "Adrián P.",
    duracion: "8 meses",
    resultado: "IFBB Amateur",
    antes: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=400&h=500&fit=crop&q=80&grayscale",
    despues: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&h=500&fit=crop&q=80&grayscale",
    plan: "Plan Competición",
  },
];

export default function TransformacionesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 100);
            });
          }
        });
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="transformaciones"
      ref={sectionRef}
      style={{
        background: "#050505",
        borderTop: "4px solid #FFFF00",
        padding: "6rem 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background number */}
      <div className="brut-section-number">05</div>

      <div className="container">
        {/* Label */}
        <div className="brut-label reveal" style={{ marginBottom: "1rem" }}>
          ▶ Sección 05 — Prueba de Hierro
        </div>

        {/* Headline */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            flexWrap: "wrap",
            gap: "2rem",
            marginBottom: "3rem",
          }}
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
            ANTES
            <br />
            <span style={{ color: "#FFFF00" }}>& DESPUÉS</span>
            <br />
            REALES
          </h2>

          <p
            className="reveal"
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: "1rem",
              color: "#666666",
              maxWidth: "350px",
              lineHeight: "1.5",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            Sin filtros. Sin Photoshop. Solo resultados documentados de atletas
            reales que confiaron en el método.
          </p>
        </div>

        {/* Transformation grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "4px",
          }}
        >
          {transformaciones.map((t, i) => (
            <div
              key={i}
              className="reveal"
              style={{
                position: "relative",
                overflow: "hidden",
                border: "4px solid #000000",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.border = "4px solid #FFFF00";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.border = "4px solid #000000";
              }}
            >
              {/* Before/After images side by side */}
              <div style={{ display: "flex", height: "400px" }}>
                {/* Before */}
                <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
                  <img
                    src={t.antes}
                    alt={`Antes — ${t.nombre}`}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      filter: "grayscale(100%) contrast(1.1) brightness(0.8)",
                      transition: "transform 0.3s",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLImageElement).style.transform = "scale(1.05)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLImageElement).style.transform = "scale(1)";
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: "0.75rem",
                      left: "0.75rem",
                      background: "#000000",
                      border: "2px solid rgba(255,255,255,0.3)",
                      padding: "0.2rem 0.6rem",
                      fontFamily: "'Oswald', sans-serif",
                      fontWeight: 700,
                      fontSize: "0.75rem",
                      textTransform: "uppercase",
                      color: "#FFFFFF",
                      letterSpacing: "0.1em",
                    }}
                  >
                    ANTES
                  </div>
                </div>

                {/* Divider */}
                <div style={{ width: "3px", background: "#FFFF00", flexShrink: 0 }} />

                {/* After */}
                <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
                  <img
                    src={t.despues}
                    alt={`Después — ${t.nombre}`}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      filter: "grayscale(100%) contrast(1.2) brightness(0.9)",
                      transition: "transform 0.3s",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLImageElement).style.transform = "scale(1.05)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLImageElement).style.transform = "scale(1)";
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: "0.75rem",
                      right: "0.75rem",
                      background: "#FFFF00",
                      padding: "0.2rem 0.6rem",
                      fontFamily: "'Oswald', sans-serif",
                      fontWeight: 700,
                      fontSize: "0.75rem",
                      textTransform: "uppercase",
                      color: "#000000",
                      letterSpacing: "0.1em",
                    }}
                  >
                    DESPUÉS
                  </div>
                </div>
              </div>

              {/* Info overlay */}
              <div
                style={{
                  background: "#000000",
                  borderTop: "3px solid #FFFF00",
                  padding: "1rem 1.25rem",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "0.5rem",
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: "'Oswald', sans-serif",
                      fontWeight: 700,
                      fontSize: "1rem",
                      textTransform: "uppercase",
                      color: "#FFFFFF",
                    }}
                  >
                    {t.nombre}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontSize: "0.8rem",
                      color: "#666666",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {t.duracion} · {t.plan}
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    fontWeight: 700,
                    fontSize: "1rem",
                    textTransform: "uppercase",
                    color: "#FFFF00",
                  }}
                >
                  {t.resultado}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className="reveal"
          style={{
            marginTop: "4rem",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: "1.1rem",
              color: "#888888",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              marginBottom: "2rem",
            }}
          >
            ¿Quieres ser el próximo caso de éxito?
          </p>
          <button
            onClick={() => {
              const el = document.getElementById("planes");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="brut-btn"
            style={{ fontSize: "1.2rem", padding: "1.2rem 4rem" }}
          >
            Empieza Tu Transformación →
          </button>
        </div>
      </div>
    </section>
  );
}
