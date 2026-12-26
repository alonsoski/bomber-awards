# Bomberitos Awards — The Flores Family

Página web de los **Bomberitos Awards**: el paseo familiar de Año Nuevo, la gala en **Miami Rulo** y la lista oficial de categorías. Hecha con **React + Vite** y CSS propio (sin frameworks de estilos).

🔗 **Sitio publicado:** <https://alonsoski.github.io/bomber-awards/>

## Características

- **Cuenta regresiva** en grande al inicio: días, horas, minutos y segundos para el **1 de enero a las 20:00** (hora local del dispositivo).
- **Diseño responsive** (móvil, tablet y escritorio) con una paleta negro y rojo fuego, con toques de naranja.
- **Logo circular** de Bomberitos Awards (`public/favicon.png`) en el header y el footer.
- **Sección de la productora AyC** (Alexi y Cristian): logo `public/ayclogo.png`, descripción oficial, equipo de trabajo (dirección ejecutiva, áreas y practicante) y carrusel de 3 fotos (`public/ayc1.jpeg`, `ayc2.jpeg`, `ayc3.jpeg`) con flechas, puntos, teclado y swipe.
- **Créditos**: producción y derechos reservados a nombre de AyC en el footer.
- **Menú móvil** accesible: se cierra con `Escape` y al pulsar cualquier enlace.
- **Accesibilidad**: foco visible y resumen de la cuenta regresiva para lectores de pantalla.

> La sección de premios se retiró de la página (revelaba premios sorpresa). El código de categorías y votación quedó en el historial de git.

## Desarrollo local

```bash
npm install
npm run dev
```

Se abre en <http://localhost:5173>. El servidor ya escucha en toda la red local, así que otros dispositivos de la misma Wi-Fi pueden entrar con `http://<tu-ip-local>:5173` (puede ser necesario permitir Node.js en el firewall).

```bash
npm run build    # genera la versión de producción en dist/
npm run preview  # sirve dist/ en http://localhost:4173
```

## Configuración

| Qué quieres cambiar | Dónde |
| --- | --- |
| Textos e imágenes de la productora AyC | `src/components/Producer.jsx` |
| Fecha y hora del contador | `TARGET_DATE` en `src/components/Countdown.jsx` |
| Colores y tipografía (tokens) | `src/index.css` |
| Estilos de las secciones | `src/App.css` |

> El contador usa la hora local del dispositivo que abre la página y se detiene en `00 : 00 : 00 : 00` cuando llega la fecha objetivo.

## Estructura

```
.github/workflows/deploy.yml   Despliegue automático a GitHub Pages
public/favicon.png             Logo de Bomberitos Awards (favicon e ícono circular del header/footer)
public/ayclogo.png             Logo de la productora AyC
public/ayc1.jpeg … ayc3.jpeg   Fotos del carrusel de AyC (optimizadas para web)
originales-ayc/                Fotos originales en alta resolución (ignoradas por git)
src/
  assets/crest.png             Emblema oficial
  components/                  Header, Hero, Countdown, InfoStrip, Program, Venue, Producer, Footer, Icon
  utils/countdown.js           Cálculo del tiempo restante
  App.jsx                      Composición de la página
  App.css / index.css          Estilos
  main.jsx                     Punto de entrada
index.html
vite.config.js
README.md                      Documentación para humanos
AGENT.md                       Contexto y estado del proyecto para agentes de IA
```

## Despliegue

Cada push a `main` ejecuta el workflow de GitHub Actions (`.github/workflows/deploy.yml`), construye el sitio y lo publica en **GitHub Pages**.

Las rutas del build son relativas (`base: './'`), así que el mismo `dist/` funciona tanto en un subdirectorio de GitHub Pages como en la raíz de un dominio propio (Vercel, Netlify, etc.).

## Referencias

- `code.html` y `screen.png` son el diseño original en HTML + Tailwind que sirvió de base para esta versión en React.
- Las fuentes (Plus Jakarta Sans y Space Grotesk) y los íconos (Material Symbols) se cargan desde Google Fonts.
