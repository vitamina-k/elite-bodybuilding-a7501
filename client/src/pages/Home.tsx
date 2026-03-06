/*
 * HOME PAGE — CULTURISMO DE ÉLITE
 * Diseño: Brutalism Web Design Industrial
 * Paleta: Negro #000000 | Amarillo eléctrico #FFFF00 | Blanco #FFFFFF
 * Tipografía: Oswald (display) + Barlow Condensed (body)
 * Secciones: Hero → Credenciales → Método → Planes → Club Privado → Transformaciones → Contacto
 */

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CredencialesSection from "@/components/CredencialesSection";
import MetodoSection from "@/components/MetodoSection";
import PlanesSection from "@/components/PlanesSection";
import ClubSection from "@/components/ClubSection";
import TransformacionesSection from "@/components/TransformacionesSection";
import ContactoSection from "@/components/ContactoSection";

export default function Home() {
  return (
    <div
      style={{
        background: "#000000",
        minHeight: "100vh",
        fontFamily: "'Barlow Condensed', sans-serif",
      }}
    >
      <Navbar />
      <HeroSection />
      <CredencialesSection />
      <MetodoSection />
      <PlanesSection />
      <ClubSection />
      <TransformacionesSection />
      <ContactoSection />
    </div>
  );
}
