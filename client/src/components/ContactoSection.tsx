/*
 * SECCIÓN CONTACTO + FOOTER — CTA FINAL
 * Brutalismo: fondo negro, formulario con bordes amarillos, footer minimalista
 */

import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

export default function ContactoSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState({ nombre: "", email: "", plan: "", mensaje: "" });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el, i) => {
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nombre || !form.email) {
      toast.error("Rellena al menos tu nombre y email.");
      return;
    }
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success("¡Solicitud recibida! Te contactamos en menos de 24 horas.");
      setForm({ nombre: "", email: "", plan: "", mensaje: "" });
    }, 1200);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "#000000",
    border: "3px solid rgba(255,255,0,0.4)",
    color: "#FFFFFF",
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: "1rem",
    padding: "0.9rem 1rem",
    outline: "none",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    transition: "border-color 0.15s",
  };

  return (
    <>
      <section
        id="contacto"
        ref={sectionRef}
        style={{
          background: "#000000",
          borderTop: "4px solid #FFFF00",
          padding: "6rem 0",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background gym image */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663410040610/Qz9MeZogJgR98ri99TjvVj/transformation-bg-32nHHPEQuoLm2DCMHaHtEo.webp)`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.07,
          }}
        />

        <div className="brut-section-number">06</div>

        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          {/* Label */}
          <div className="brut-label reveal" style={{ marginBottom: "1rem" }}>
            ▶ Sección 06 — Contacto
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "4rem",
              alignItems: "start",
            }}
            className="contacto-grid"
          >
            {/* Left: headline */}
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
                  marginBottom: "2rem",
                }}
              >
                DA EL
                <br />
                <span style={{ color: "#FFFF00" }}>PRIMER</span>
                <br />
                PASO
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
                  marginBottom: "3rem",
                  maxWidth: "450px",
                }}
              >
                Rellena el formulario y te contactamos en menos de 24 horas.
                Sin compromisos. Sin presiones. Solo una conversación honesta
                sobre tus objetivos.
              </p>

              {/* Contact info */}
              <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {[
                  { icon: "📱", label: "WhatsApp", value: "+34 600 000 000" },
                  { icon: "📧", label: "Email", value: "info@elitebody.es" },
                  { icon: "📍", label: "Asesoría", value: "100% Online — España y LATAM" },
                ].map((item) => (
                  <div key={item.label} style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                    <span style={{ fontSize: "1.3rem" }}>{item.icon}</span>
                    <div>
                      <div
                        style={{
                          fontFamily: "'Barlow Condensed', sans-serif",
                          fontSize: "0.75rem",
                          textTransform: "uppercase",
                          letterSpacing: "0.2em",
                          color: "#FFFF00",
                        }}
                      >
                        {item.label}
                      </div>
                      <div
                        style={{
                          fontFamily: "'Barlow Condensed', sans-serif",
                          fontSize: "1rem",
                          color: "#CCCCCC",
                          textTransform: "uppercase",
                        }}
                      >
                        {item.value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: form */}
            <div
              className="reveal"
              style={{
                border: "4px solid #FFFF00",
                padding: "3rem",
                background: "rgba(255,255,0,0.02)",
              }}
            >
              <div
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontWeight: 700,
                  fontSize: "1.5rem",
                  textTransform: "uppercase",
                  color: "#FFFF00",
                  marginBottom: "2rem",
                  letterSpacing: "0.05em",
                }}
              >
                Solicita Tu Plaza
              </div>

              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                <div>
                  <label
                    style={{
                      display: "block",
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontSize: "0.75rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.2em",
                      color: "#FFFF00",
                      marginBottom: "0.5rem",
                    }}
                  >
                    Nombre *
                  </label>
                  <input
                    type="text"
                    placeholder="TU NOMBRE"
                    value={form.nombre}
                    onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                    style={inputStyle}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "#FFFF00")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,0,0.4)")}
                  />
                </div>

                <div>
                  <label
                    style={{
                      display: "block",
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontSize: "0.75rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.2em",
                      color: "#FFFF00",
                      marginBottom: "0.5rem",
                    }}
                  >
                    Email *
                  </label>
                  <input
                    type="email"
                    placeholder="TU@EMAIL.COM"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    style={inputStyle}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "#FFFF00")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,0,0.4)")}
                  />
                </div>

                <div>
                  <label
                    style={{
                      display: "block",
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontSize: "0.75rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.2em",
                      color: "#FFFF00",
                      marginBottom: "0.5rem",
                    }}
                  >
                    Plan de Interés
                  </label>
                  <select
                    value={form.plan}
                    onChange={(e) => setForm({ ...form, plan: e.target.value })}
                    style={{ ...inputStyle, cursor: "pointer" }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "#FFFF00")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,0,0.4)")}
                  >
                    <option value="" style={{ background: "#000" }}>SELECCIONA UN PLAN</option>
                    <option value="basico" style={{ background: "#000" }}>PLAN BÁSICO — 99€/mes</option>
                    <option value="avanzado" style={{ background: "#000" }}>PLAN AVANZADO — 199€/mes</option>
                    <option value="competicion" style={{ background: "#000" }}>PLAN COMPETICIÓN — 349€/mes</option>
                    <option value="club" style={{ background: "#000" }}>CLUB PRIVADO — 49€/mes</option>
                  </select>
                </div>

                <div>
                  <label
                    style={{
                      display: "block",
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontSize: "0.75rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.2em",
                      color: "#FFFF00",
                      marginBottom: "0.5rem",
                    }}
                  >
                    Cuéntanos tu objetivo
                  </label>
                  <textarea
                    rows={4}
                    placeholder="DESCRIBE TU OBJETIVO, EXPERIENCIA Y CUALQUIER DETALLE RELEVANTE..."
                    value={form.mensaje}
                    onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
                    style={{ ...inputStyle, resize: "vertical" }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "#FFFF00")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,0,0.4)")}
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="brut-btn"
                  style={{
                    width: "100%",
                    fontSize: "1.1rem",
                    opacity: sending ? 0.7 : 1,
                    cursor: sending ? "not-allowed" : "pointer",
                  }}
                >
                  {sending ? "Enviando..." : "Solicitar Plaza →"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          background: "#000000",
          borderTop: "3px solid rgba(255,255,0,0.3)",
          padding: "3rem 0 2rem",
        }}
      >
        <div className="container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "2rem",
              marginBottom: "2rem",
            }}
          >
            {/* Logo */}
            <div
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontWeight: 700,
                fontSize: "1.8rem",
                textTransform: "uppercase",
                color: "#FFFF00",
              }}
            >
              ÉLITE<span style={{ color: "#FFFFFF" }}>BODY</span>
            </div>

            {/* Social links */}
            <div style={{ display: "flex", gap: "2rem" }}>
              {["Instagram", "YouTube", "TikTok", "Telegram"].map((social) => (
                <a
                  key={social}
                  href="#"
                  onClick={(e) => { e.preventDefault(); toast.info(`${social} — próximamente`); }}
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 600,
                    fontSize: "0.85rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.15em",
                    color: "#555555",
                    textDecoration: "none",
                    transition: "color 0.1s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#FFFF00")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#555555")}
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          <div
            style={{
              borderTop: "1px solid rgba(255,255,0,0.15)",
              paddingTop: "1.5rem",
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "1rem",
            }}
          >
            <p
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "0.8rem",
                color: "#444444",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}
            >
              © 2025 Culturismo de Élite · Todos los derechos reservados
            </p>
            <div style={{ display: "flex", gap: "2rem" }}>
              {["Aviso Legal", "Privacidad", "Cookies"].map((link) => (
                <a
                  key={link}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: "0.8rem",
                    color: "#444444",
                    textDecoration: "none",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    transition: "color 0.1s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#FFFF00")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#444444")}
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @media (min-width: 1024px) {
          .contacto-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </>
  );
}
