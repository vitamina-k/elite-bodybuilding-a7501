/*
 * SECCIÓN PLANES — "MATRIZ DE PLANES Y CUOTAS"
 * Brutalismo: tres columnas independientes con borde amarillo grueso
 * Plan destacado (Avanzado) con fondo amarillo y texto negro
 */

import { useEffect, useRef } from "react";
import { Check } from "lucide-react";

const planes = [
  {
    id: "basico",
    nombre: "PLAN BÁSICO",
    precio: "99",
    periodo: "/ mes",
    tagline: "El punto de partida",
    destacado: false,
    features: [
      "Plan de nutrición personalizado",
      "Rutina de entrenamiento adaptada",
      "Revisión mensual de progreso",
      "Acceso a la app de seguimiento",
      "Soporte por email (48h respuesta)",
    ],
    noIncluye: [
      "Ajustes semanales",
      "Contacto directo WhatsApp",
      "Corrección técnica por vídeo",
    ],
    cta: "Empezar Básico",
  },
  {
    id: "avanzado",
    nombre: "PLAN AVANZADO",
    precio: "199",
    periodo: "/ mes",
    tagline: "El más elegido",
    destacado: true,
    features: [
      "Todo lo del Plan Básico",
      "Ajustes semanales obligatorios",
      "Contacto directo WhatsApp/Telegram",
      "Corrección técnica por vídeo",
      "Revisión semanal de fotos y métricas",
      "Acceso prioritario al asesor",
      "Plan de suplementación",
    ],
    noIncluye: [
      "Preparación específica para tarima",
    ],
    cta: "Empezar Avanzado",
  },
  {
    id: "competicion",
    nombre: "PLAN COMPETICIÓN",
    precio: "349",
    periodo: "/ mes",
    tagline: "Para subir al escenario",
    destacado: false,
    features: [
      "Todo lo del Plan Avanzado",
      "Preparación específica para tarima",
      "Protocolo de peak week",
      "Estrategia de posing y presentación",
      "Gestión de inscripciones y federación",
      "Seguimiento diario en semanas previas",
      "Soporte el día de la competición",
    ],
    noIncluye: [],
    cta: "Empezar Competición",
  },
];

export default function PlanesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 120);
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
      id="planes"
      ref={sectionRef}
      style={{
        background: "#000000",
        borderTop: "4px solid #FFFF00",
        padding: "6rem 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background number */}
      <div className="brut-section-number">03</div>

      <div className="container">
        {/* Label */}
        <div className="brut-label reveal" style={{ marginBottom: "1rem" }}>
          ▶ Sección 03 — Planes y Cuotas
        </div>

        {/* Headline */}
        <h2
          className="reveal"
          style={{
            fontFamily: "'Oswald', sans-serif",
            fontWeight: 700,
            fontSize: "clamp(2.5rem, 6vw, 5.5rem)",
            textTransform: "uppercase",
            lineHeight: "0.92",
            color: "#FFFFFF",
            marginBottom: "1rem",
          }}
        >
          ELIGE TU NIVEL
          <br />
          <span style={{ color: "#FFFF00" }}>DE COMPROMISO</span>
        </h2>

        <p
          className="reveal"
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: "1.1rem",
            color: "#AAAAAA",
            marginBottom: "4rem",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          Precios directos. Sin letra pequeña. Sin sorpresas.
        </p>

        {/* Plans grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "0",
          }}
        >
          {planes.map((plan, i) => (
            <div
              key={plan.id}
              className="reveal"
              style={{
                border: `4px solid ${plan.destacado ? "#FFFF00" : "rgba(255,255,0,0.35)"}`,
                marginLeft: i > 0 ? "-4px" : "0",
                background: plan.destacado ? "#FFFF00" : "#000000",
                display: "flex",
                flexDirection: "column",
                position: "relative",
                zIndex: plan.destacado ? 2 : 1,
              }}
            >
              {/* Plan header */}
              <div
                style={{
                  padding: "2rem 2rem 1.5rem",
                  borderBottom: `3px solid ${plan.destacado ? "#000000" : "rgba(255,255,0,0.3)"}`,
                }}
              >
                {plan.destacado && (
                  <div
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontWeight: 700,
                      fontSize: "0.7rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.2em",
                      background: "#000000",
                      color: "#FFFF00",
                      padding: "0.3rem 0.8rem",
                      display: "inline-block",
                      marginBottom: "1rem",
                    }}
                  >
                    ★ Más Popular
                  </div>
                )}

                <div
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 600,
                    fontSize: "0.75rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.2em",
                    color: plan.destacado ? "#333333" : "#888888",
                    marginBottom: "0.5rem",
                  }}
                >
                  {plan.tagline}
                </div>

                <div
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    fontWeight: 700,
                    fontSize: "1.4rem",
                    textTransform: "uppercase",
                    color: plan.destacado ? "#000000" : "#FFFF00",
                    marginBottom: "1rem",
                    letterSpacing: "0.05em",
                  }}
                >
                  {plan.nombre}
                </div>

                <div style={{ display: "flex", alignItems: "baseline", gap: "0.25rem" }}>
                  <span
                    style={{
                      fontFamily: "'Oswald', sans-serif",
                      fontWeight: 700,
                      fontSize: "3.5rem",
                      color: plan.destacado ? "#000000" : "#FFFFFF",
                      lineHeight: 1,
                    }}
                  >
                    {plan.precio}€
                  </span>
                  <span
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontSize: "1rem",
                      color: plan.destacado ? "#444444" : "#666666",
                      textTransform: "uppercase",
                    }}
                  >
                    {plan.periodo}
                  </span>
                </div>
              </div>

              {/* Features */}
              <div style={{ padding: "1.5rem 2rem", flex: 1 }}>
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {plan.features.map((f, j) => (
                    <li
                      key={j}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "0.75rem",
                        marginBottom: "0.75rem",
                        fontFamily: "'Barlow Condensed', sans-serif",
                        fontSize: "0.95rem",
                        color: plan.destacado ? "#111111" : "#CCCCCC",
                        lineHeight: "1.4",
                      }}
                    >
                      <Check
                        size={16}
                        style={{
                          color: plan.destacado ? "#000000" : "#FFFF00",
                          flexShrink: 0,
                          marginTop: "2px",
                        }}
                      />
                      {f}
                    </li>
                  ))}
                  {plan.noIncluye.map((f, j) => (
                    <li
                      key={`no-${j}`}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "0.75rem",
                        marginBottom: "0.75rem",
                        fontFamily: "'Barlow Condensed', sans-serif",
                        fontSize: "0.95rem",
                        color: plan.destacado ? "#666666" : "#444444",
                        lineHeight: "1.4",
                        textDecoration: "line-through",
                      }}
                    >
                      <span style={{ width: "16px", flexShrink: 0 }}>✕</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div style={{ padding: "1.5rem 2rem 2rem" }}>
                <button
                  onClick={() => {
                    const el = document.getElementById("contacto");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  style={{
                    width: "100%",
                    fontFamily: "'Oswald', sans-serif",
                    fontWeight: 700,
                    fontSize: "1.1rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    padding: "1.1rem",
                    border: `4px solid ${plan.destacado ? "#000000" : "#FFFF00"}`,
                    background: plan.destacado ? "#000000" : "#FFFF00",
                    color: plan.destacado ? "#FFFF00" : "#000000",
                    cursor: "pointer",
                    transition: "background 0.1s, color 0.1s",
                  }}
                  onMouseEnter={(e) => {
                    if (plan.destacado) {
                      (e.currentTarget as HTMLButtonElement).style.background = "#222222";
                    } else {
                      (e.currentTarget as HTMLButtonElement).style.background = "#000000";
                      (e.currentTarget as HTMLButtonElement).style.color = "#FFFF00";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (plan.destacado) {
                      (e.currentTarget as HTMLButtonElement).style.background = "#000000";
                    } else {
                      (e.currentTarget as HTMLButtonElement).style.background = "#FFFF00";
                      (e.currentTarget as HTMLButtonElement).style.color = "#000000";
                    }
                  }}
                >
                  {plan.cta} →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <p
          className="reveal"
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: "0.85rem",
            color: "#555555",
            textAlign: "center",
            marginTop: "2rem",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
          }}
        >
          Sin permanencias mínimas · Cancelación en cualquier momento · IVA incluido
        </p>
      </div>
    </section>
  );
}
