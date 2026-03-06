/*
 * HERO SECTION — "THE STATEMENT"
 * Brutalismo: imagen chiaroscuro de fondo, titular gigante en amarillo, CTA agresivo
 * Tipografía: Oswald 700 uppercase, tamaño masivo (clamp 5rem-12vw)
 */

export default function HeroSection() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "100vh",
        background: "#000000",
        display: "flex",
        alignItems: "flex-end",
        overflow: "hidden",
      }}
    >
      {/* Background image */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663410040610/Qz9MeZogJgR98ri99TjvVj/hero-bodybuilder-S2KixpvFfJgeK8HvRNv6V9.webp)`,
          backgroundSize: "cover",
          backgroundPosition: "center top",
          backgroundRepeat: "no-repeat",
          opacity: 0.55,
        }}
      />

      {/* Dark gradient overlay — bottom to top so text is legible */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to top, #000000 30%, rgba(0,0,0,0.4) 70%, rgba(0,0,0,0.1) 100%)",
        }}
      />

      {/* Yellow left accent bar */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: "6px",
          background: "#FFFF00",
        }}
      />

      {/* Content */}
      <div
        className="container"
        style={{
          position: "relative",
          zIndex: 2,
          paddingBottom: "5rem",
          paddingTop: "8rem",
        }}
      >
        {/* Eyebrow label */}
        <div className="brut-label" style={{ marginBottom: "1.5rem" }}>
          ▶ Asesoría de Culturismo Profesional · IFBB Pro
        </div>

        {/* Main headline */}
        <h1
          style={{
            fontFamily: "'Oswald', sans-serif",
            fontWeight: 700,
            fontSize: "clamp(3.5rem, 9vw, 9rem)",
            textTransform: "uppercase",
            lineHeight: "0.92",
            color: "#FFFF00",
            marginBottom: "1.5rem",
            maxWidth: "900px",
          }}
        >
          CULTURISMO
          <br />
          DE ÉLITE:
          <br />
          <span style={{ color: "#FFFFFF" }}>RESULTADOS</span>
          <br />
          <span
            style={{
              color: "#FFFFFF",
              WebkitTextStroke: "2px #FFFF00",
              WebkitTextFillColor: "transparent",
            }}
          >
            SIN EXCUSAS
          </span>
        </h1>

        {/* Subheadline */}
        <p
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 400,
            fontSize: "clamp(1rem, 2.2vw, 1.4rem)",
            color: "#CCCCCC",
            maxWidth: "600px",
            marginBottom: "3rem",
            lineHeight: "1.5",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          Asesoramiento online · Nutrición brutal · Entrenamiento de hierro
          <br />y seguimiento obsesivo. Sin atajos. Sin PDF genéricos.
        </p>

        {/* CTA buttons */}
        <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
          <button
            onClick={() => scrollTo("planes")}
            className="brut-btn"
            style={{ fontSize: "1.1rem", padding: "1.1rem 3rem" }}
          >
            Empieza Tu Transformación
          </button>
          <button
            onClick={() => scrollTo("metodo")}
            className="brut-btn-outline"
            style={{ fontSize: "1.1rem", padding: "1.1rem 2rem" }}
          >
            Conoce el Método
          </button>
        </div>

        {/* Stats bar */}
        <div
          style={{
            marginTop: "4rem",
            display: "flex",
            gap: "3rem",
            flexWrap: "wrap",
            borderTop: "2px solid rgba(255,255,0,0.3)",
            paddingTop: "2rem",
          }}
        >
          {[
            { num: "+200", label: "Atletas Transformados" },
            { num: "12+", label: "Años de Experiencia" },
            { num: "100%", label: "Seguimiento Real" },
            { num: "IFBB", label: "Certificación Pro" },
          ].map((stat) => (
            <div key={stat.label}>
              <div
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontWeight: 700,
                  fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
                  color: "#FFFF00",
                  lineHeight: 1,
                }}
              >
                {stat.num}
              </div>
              <div
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: "0.8rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.15em",
                  color: "#888888",
                  marginTop: "0.25rem",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "2rem",
          right: "2rem",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
        }}
      >
        <span
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: "0.7rem",
            textTransform: "uppercase",
            letterSpacing: "0.2em",
            color: "#FFFF00",
            writingMode: "vertical-rl",
          }}
        >
          Scroll
        </span>
        <div
          style={{
            width: "1px",
            height: "60px",
            background: "linear-gradient(to bottom, #FFFF00, transparent)",
          }}
        />
      </div>
    </section>
  );
}
