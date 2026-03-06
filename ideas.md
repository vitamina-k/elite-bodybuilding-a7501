# Ideas de Diseño — Culturismo de Élite

## Enfoque elegido: Brutalismo Industrial Hardcore

### Movimiento de Diseño
**Brutalism Web Design** con influencias del cartelismo industrial soviético y la estética del powerlifting underground.

### Principios Fundamentales
1. **Crudeza sin disculpas**: Sin degradados suaves, sin bordes redondeados excesivos, sin sombras decorativas. Solo bloques de color sólidos y bordes gruesos.
2. **Tipografía que grita**: Titulares en mayúsculas que ocupan el 80% del ancho de pantalla. La jerarquía visual se construye con tamaño, no con color.
3. **Grid visible y agresivo**: Las columnas y filas son elementos visuales en sí mismos, reforzados con bordes de 3-4px en amarillo.
4. **Contraste máximo**: Negro puro (#000000) vs Amarillo eléctrico (#FFFF00). No hay término medio.

### Filosofía de Color
- **Fondo dominante**: Negro puro `#000000` — representa la oscuridad del gimnasio, el hierro, la seriedad.
- **Acento de acción**: Amarillo eléctrico `#FFFF00` — peligro, energía, atención inmediata. Solo para CTAs, bordes y destacados.
- **Texto principal**: Blanco `#FFFFFF` — máxima legibilidad sobre negro.
- **Texto secundario**: Gris claro `#CCCCCC` — jerarquía sin romper el esquema.
- **Sin colores intermedios**: Nada de grises suaves, azules, ni verdes. Solo el trío negro/amarillo/blanco.

### Paradigma de Layout
- Secciones a pantalla completa con bordes gruesos amarillos como separadores.
- Grid asimétrico: columnas de diferentes anchos (60/40, 70/30) para romper la monotonía.
- Texto masivo que actúa como elemento visual, no solo informativo.
- Imágenes en blanco y negro o alto contraste, nunca coloridas.

### Elementos Distintivos
1. **Bordes amarillos de 4px** en todos los contenedores de importancia.
2. **Números gigantes** como decoración de fondo (ej. "01", "02" en cada sección).
3. **Texto en uppercase** en todos los titulares y CTAs sin excepción.

### Filosofía de Interacción
- Hover en botones: inversión de colores (fondo amarillo → fondo negro, texto negro → texto amarillo).
- Scroll reveal: entradas bruscas desde la izquierda o abajo, sin suavizado excesivo.
- Sin animaciones decorativas: solo las funcionales.

### Animaciones
- `transform: translateX(-20px)` → `translateX(0)` en 0.3s para entradas de sección.
- Hover en botones: transición de 0.1s (rápida y agresiva, no suave).
- Sin parallax ni efectos de partículas.

### Sistema Tipográfico
- **Display/Titulares**: `Oswald` (Extra Bold 800) — agresivo, condensado, industrial.
- **Cuerpo**: `Barlow Condensed` (Regular 400, SemiBold 600) — legible, compacto, funcional.
- Tamaños: H1 = 6-10vw, H2 = 4-6vw, H3 = 2-3rem, Body = 1rem.
- Todo en UPPERCASE para titulares.
