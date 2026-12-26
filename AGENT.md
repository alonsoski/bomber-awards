# AGENT.md — Contexto del proyecto para agentes de IA

> Última actualización: **2026-12-26** (hora local de Chile, UTC-3).
> Este archivo es el relevo para continuar el trabajo sin contexto previo. Mantenerlo actualizado al terminar cambios importantes.

## 1. Resumen

Página web de los **Bomberitos Awards — The Flores Family**: cuenta regresiva, paseo familiar, gala en **Miami Rulo** y lista oficial de premios meme.

- **Origen:** el diseño original estaba en `code.html` (HTML + Tailwind por CDN). Se rehízo como SPA en **React 19 + Vite 8 con CSS propio** (sin Tailwind), conservando textos, paleta, secciones y el emblema.
- **Dueño:** José / usuario de GitHub **alonsoski** (habla español; responderle siempre en español).
- **Sitio en producción:** <https://alonsoski.github.io/bomber-awards/>
- **Repositorio público:** <https://github.com/alonsoski/bomber-awards>
- **Carpeta local:** `C:\Users\Jose\Desktop\pagina awards` (Windows, PowerShell; la ruta tiene un espacio).
- `code.html` y `screen.png` son las referencias originales y **no deben modificarse**.

## 2. Estado actual (26-dic-2026)

- La página funciona en local y en GitHub Pages (HTTPS).
- **Cuenta regresiva** grande como primera pieza visible, apuntando al **1 de enero de 2027 a las 20:00, hora local del dispositivo**.
- **14 categorías reales** en la sección de premios. Las tarjetas muestran solo `Categoría NN`, un ícono dorado y el título.
- **Sin candidatos, sin descripciones y sin votación** (desactivada temporalmente a pedido del usuario; el código de votación quedó en el historial de git, ver §7).
- El contador de la sección dice `14 categorías`; los CTA dicen `Ver Categorías`.
- El **Programa Oficial** todavía muestra sus tags (`Punto de encuentro puntual`, `Material para memes`, `Discursos de 30 segundos`, `Brindis 00:00`). El usuario dijo «elimina los tags que hay en la parte de abajo por ahora»: se interpretó como los chips de candidatos de los premios. **Pendiente confirmar** si también quería quitar estos tags del programa.
- Los nombres de las categorías se normalizaron con mayúsculas de título y tildes (el usuario las escribió en minúsculas y sin tildes). **Pendiente confirmar** si prefiere el texto literal original.
- Hay un archivo **sin trackear** `public/ayclogo.png` (1254×1254, ~1,7 MB, agregado por el usuario el 26-dic ~19:13). No está referenciado en el código ni commiteado. **No borrarlo**; preguntar para qué lo quiere usar antes de integrarlo.

### Próximos pasos probables

1. El usuario entregue **candidatos reales** (y quizá descripciones) por categoría → mostrarlos y/o reactivar la votación.
2. Confirmar si se eliminan los tags del Programa Oficial.
3. Confirmar ortografía/capitalización exacta de las categorías.
4. Si pide votación **compartida entre dispositivos** (resultados centralizados), hoy no existe backend: los votos eran solo `localStorage` por navegador. Haría falta Supabase/Firebase u otro backend.
5. Posible uso de `public/ayclogo.png` (¿nuevo logo? todavía no se sabe dónde va).

## 3. Stack y comandos

- Node.js `v24.22.0` (local), npm `11.19.1`, git `2.50.0`.
- Dependencias: `react ^19.3.1`, `react-dom ^19.3.1`; dev: `vite ^8.4.6`, `@vitejs/plugin-react ^6.4.0`. No agregar librerías si no son necesarias.

```bash
npm install       # dependencias
npm run dev       # desarrollo en http://localhost:5173 (también escucha en la LAN)
npm run build     # build de producción en dist/
npm run preview   # sirve dist/ en http://localhost:4173 (también en la LAN)
```

- `vite.config.js`: `base: './'` (rutas relativas, funciona en subdirectorio de Pages o dominio propio), `server: { host: true, port: 5173, strictPort: true, cors: true }`, `preview: { host: true, port: 4173, strictPort: true, cors: true }`.
- El usuario suele tener **su propio `npm run dev` corriendo en una terminal** (puerto 5173). No lanzar otro servidor en 5173 mientras exista; Vite recarga solo al cambiar archivos y se reinicia al cambiar `vite.config.js`.

## 4. Estructura

```
.github/workflows/deploy.yml   Workflow de GitHub Pages (push a main)
public/favicon.png             Favicon 64×64 (generado desde el emblema)
public/ayclogo.png             ⚠️ Sin trackear, agregado por el usuario; propósito desconocido
src/
  main.jsx                     Punto de entrada (StrictMode)
  App.jsx                      Compone Header, Hero, InfoStrip, Program, Venue, Awards, Footer
  index.css                    Reset, tokens de color/tipografía, .sr-only, iconos Material Symbols
  App.css                      Todos los estilos de secciones (mobile-first, breakpoints 640/768/1024px)
  assets/crest.png             Emblema (extraído del base64 de code.html; ~1 MB)
  components/
    Icon.jsx                   <span class="material-symbols-outlined" aria-hidden="true">{name}</span>
    Header.jsx                 Header sticky; nav escritorio; botón "Ver Categorías"; menú móvil (Escape + click)
    Hero.jsx                   Contiene <Countdown /> + badge, h1, texto, CTA, emblema y ficha fecha/sede
    Countdown.jsx              Cuenta regresiva (TARGET_DATE, tick cada 1 s)
    InfoStrip.jsx              Franja de 4 datos (Parte I, Parte II, Lugar, Código de vestimenta)
    Program.jsx                Programa Oficial: 2 tarjetas con horario y tags
    Venue.jsx                  Miami Rulo + ficha de acceso
    Awards.jsx                 Grid de categorías (sin candidatos por ahora)
    Footer.jsx                 Pie de página
  data/awards.js               Array de 14 categorías: { id, number, title, icon }
  utils/countdown.js           getTimeLeft(target, now) y pad2(value)
README.md                      Documentación para humanos (español)
AGENT.md                       Este archivo
```

Secciones con id para anclas: `#inicio` (hero, incluye contador), `#paseo-gala`, `#sede`, `#premios`.
`section[id] { scroll-margin-top: 80px }` compensa el header sticky.

## 5. Diseño y estilos

- **Tokens** en `src/index.css` (`:root`): `--primary #f2ca50`, `--on-primary #3c2f00`, `--primary-container #d4af37`, `--surface #131315`, `--on-surface #e5e1e4`, `--on-surface-rgb 229,225,228`, `--on-surface-variant #d0c5af`, `--outline #99907c`, `--surface-container-low #1b1b1d`. Se usan como `rgba(var(--on-surface-rgb), 0.03)` para fondos translúcidos.
- **Fuentes** (Google Fonts en `index.html`): Plus Jakarta Sans (display/headline/title/body) y Space Grotesk (labels/eyebrows). **Íconos:** Material Symbols Outlined por ligadura (requiere internet; si no carga, se ve el nombre de la ligadura).
- **Idioma:** `lang="es"`; todo el texto visible en español.
- **Contenedor:** `.container` máx. 1152px, padding lateral 24px. Tarjetas: `border-radius: 28px`, fondo `rgba(on-surface, 0.03–0.05)`, hover sutil.
- **Breakpoints:** 640px (botón header, 4 columnas del contador), 768px (nav escritorio, grids de 2 columnas, títulos 36px), 1024px (hero y sede a 12 columnas).
- **Countdown responsive:** 2×2 en móvil (<640px), 4 columnas ≥640px; dígitos dorados `clamp(56px, 17vw, 84px)` / `clamp(64px, 8.4vw, 112px)`; panel con radial glow dorado y separadores de 1px.
- El emblema va en un círculo `background: var(--on-surface)` con `object-fit: contain; mix-blend-mode: multiply`.
- No usar Tailwind; mantener CSS semántico con clases tipo BEM (`.award-card__title`).
- `prefers-reduced-motion` desactiva el scroll suave.

## 6. Cuenta regresiva

- `src/components/Countdown.jsx`:
  - `TARGET_DATE = new Date(2027, 0, 1, 20, 0, 0)` → **1 de enero de 2027, 20:00 hora local del visitante**.
  - `TARGET_LABEL = '1 de enero · 20:00 hrs'` (chip visible).
  - `useCountdown` actualiza cada 1000 ms con `getTimeLeft(target)`; `useEffect` limpia el intervalo.
  - Unidades: Días, Horas, Minutos, Segundos con `pad2`.
  - El panel visual es `aria-hidden="true"`; hay un `<p class="sr-only" role="timer" aria-live="off">` con el resumen en texto.
  - Al llegar a la fecha queda en `00 : 00 : 00 : 00` para siempre (no salta al año siguiente).
- `src/utils/countdown.js`: `getTimeLeft` usa `Math.max(0, target - now)` y `Math.ceil(remainingMs / 1000)`; si ya pasó, todo es 0.
- ⚠️ La gala del sitio es el **31 de diciembre 20:30–00:00**, pero el usuario pidió explícitamente el contador «para el 1 de enero a las 20 horas». **No cambiarlo sin confirmar.**
- Si el usuario quiere otra fecha/año: editar `TARGET_DATE` (y `TARGET_LABEL`). Tras el 1-ene-2027 20:00 el contador quedará en ceros.

## 7. Categorías y votaciones

`src/data/awards.js` — 14 categorías en este orden (los `id` son slugs estables):

| # | Título mostrado | id | ícono |
| --- | --- | --- | --- |
| 01 | Legado Familiar | `legado-familiar` | `diversity_3` |
| 02 | Retiro Anticipado del Arbitraje | `retiro-anticipado-del-arbitraje` | `sports` |
| 03 | Jubilado y Estafado | `jubilado-y-estafado` | `savings` |
| 04 | Chispotearse el Anillo y el Celular | `chispotearse-el-anillo-y-el-celular` | `diamond` |
| 05 | Destacada Gramática y Hablamento | `destacada-gramatica-y-hablamento` | `spellcheck` |
| 06 | Corriendo por Ella | `corriendo-por-ella` | `favorite` |
| 07 | Apoyo en Recordarnos Fechas Importantes | `apoyo-en-recordarnos-fechas-importantes` | `event_available` |
| 08 | Premio Equivocado | `premio-equivocado` | `swap_horiz` |
| 09 | Mejor Baile del Siglo | `mejor-baile-del-siglo` | `nightlife` |
| 10 | Autocuidado y Estética | `autocuidado-y-estetica` | `spa` |
| 11 | Cambio de Estatus Social | `cambio-de-estatus-social` | `trending_up` |
| 12 | Risa Más Sutil | `risa-mas-sutil` | `sentiment_satisfied` |
| 13 | Mejor Deportista | `mejor-deportista` | `directions_run` |
| 14 | Excelencia Académica | `excelencia-academica` | `school` |

Texto original que dio el usuario (para referencia): «legado familiar / Retiro anticipado del arbitraje / Jubilado y estafado / chispotearse el anillo y el celular / destacada gramatica y hablamento / Corriendo por ella / apoyo en recordarnos fechas importantes / premio equivocado / Mejor Baile del siglo / autocuidado y estetica / cambio de estatus social / risa mas sutil / Mejor deportista / Excelencia academica».

- `Awards.jsx` renderiza `Categoría {number}` + ícono + `title`. El badge superior usa `{awards.length} categorías`.
- Texto introductorio actual: «Estas son las categorías oficiales de esta edición. Los ganadores recibirán su trofeo en la gala de Miami Rulo.»
- **No inventar candidatos, descripciones ni subcategorías** (los anteriores eran relleno inventado y el usuario pidió quitarlos).
- **Votación anterior (referencia, commit `e2985a5`):** cada premio tenía `nominees: [...]` y botones `.vote-btn` al fondo; un voto por categoría, clic de nuevo lo quitaba; estado en `localStorage` con clave `bomberitos_modern_votes_v1`; badge `X / N votos`; ícono por premio; subtítulo inventado tipo `01 · Premio Mayor` (eliminado). Para recuperar el código: `git show e2985a5:src/components/Awards.jsx`, `git show e2985a5:src/App.jsx`, `git show e2985a5:src/App.css`. Si vuelven los candidatos, preguntar primero si debe haber votación o solo exhibición.

## 8. Despliegue (GitHub Pages)

- Repo público `alonsoski/bomber-awards`, rama `main`. Git inicializado localmente; `origin` = `https://github.com/alonsoski/bomber-awards.git` (sin credenciales incrustadas). Config local del repo: `user.name = alonsoski`, `user.email = 110257740+alonsoski@users.noreply.github.com`. El `git config --global` solo tiene `user.email = j.alonso01@ufromail.cl` (sin `user.name`); no depender de él.
- **Cada push a `main`** ejecuta `.github/workflows/deploy.yml` («Deploy a GitHub Pages»), que hace `npm ci` → `npm run build` → publica `dist/` con Pages Actions. Tarda ~35–40 s. También se puede lanzar a mano con `workflow_dispatch`.
- Workflow: `actions/checkout@v7`, `actions/setup-node@v7` (Node 22, cache npm), `actions/configure-pages@v6` con `enablement: true`, `actions/upload-pages-artifact@v5`, `actions/deploy-pages@v5`. Permisos: `contents: read`, `pages: write`, `id-token: write`; concurrency `pages`.
- Pages está configurado con `build_type: workflow` y HTTPS forzado. URL: <https://alonsoski.github.io/bomber-awards/>.
- Historial: `2cb0db2` (sitio inicial con 8 premios y votación), `e2985a5` (versiones de acciones), `c5ba312` (14 categorías reales, sin candidatos/votación).

### Verificar un despliegue

```powershell
$gh = "$env:TEMP\gh-cli\bin\gh.exe"     # ver §9 si ya no existe
& $gh run list --repo alonsoski/bomber-awards --limit 3
& $gh run watch <RUN_ID> --repo alonsoski/bomber-awards --exit-status --interval 5
Invoke-WebRequest -Uri 'https://alonsoski.github.io/bomber-awards/' -UseBasicParsing -TimeoutSec 20 | Select-Object StatusCode
& $gh api repos/alonsoski/bomber-awards/pages --jq '{html_url, build_type, status}'
```

Tras el workflow, dar unos segundos y comprobar la URL real (no solo `dist/`): el CDN de Pages puede tardar en servir la nueva versión.

## 9. Autenticación de GitHub en esta máquina (importante)

- **GitHub CLI (`gh`) no está instalado en el sistema**: se descargó portable en `%TEMP%\gh-cli\bin\gh.exe` (v2.108.0, 26-dic-2026). `%TEMP%` puede limpiarse; si no existe, volver a descargar `gh_*_windows_amd64.zip` desde <https://github.com/cli/cli/releases/latest> o instalar con `winget install --id GitHub.cli`. No está en el `PATH`.
- Cuenta autenticada: **alonsoski** (id `110257740`). El token quedó guardado por `gh` en el **keyring de Windows** (`gh auth status`), con scopes `gist`, `read:org`, `repo`, `workflow`. Es un token **expirable** (≈8 h) con refresh token de ≈6 meses que `gh` renueva solo.
- Si hay que reautenticar o falta el scope `workflow` (necesario para pushear `.github/workflows/*`):
  ```powershell
  & $gh auth login   --hostname github.com --git-protocol https --web --clipboard
  & $gh auth refresh --hostname github.com --scopes workflow --clipboard
  ```
  Eso imprime un código de un solo uso y abre <https://github.com/login/device>; el usuario debe autorizarlo en el navegador (es el único paso que requiere su intervención). No pedirle su contraseña ni un PAT si se puede evitar.
- **Push que funcionó** (el helper `!gh auth git-credential` dio HTTP 401 en `send-pack`; no perder tiempo ahí): usar `gh auth token` y un header Basic solo para ese comando, sin guardar el token:
  ```powershell
  $gh = "$env:TEMP\gh-cli\bin\gh.exe"
  $token = (& $gh auth token 2>$null | Select-Object -First 1).Trim()
  $b64 = [Convert]::ToBase64String([Text.Encoding]::ASCII.GetBytes("x-access-token:$token"))
  git -c credential.helper= -c "http.https://github.com/.extraheader=AUTHORIZATION: Basic $b64" push origin main
  ```
  Nunca escribir el token en archivos del repo, en la URL del remoto ni en `AGENT.md`.
- `gh auth token` imprime una advertencia por stderr; por eso el `2>$null` y `Select-Object -First 1` para quedarse solo con la línea del token.
- Repo y Pages se crearon con `gh repo create` y `gh api --method POST repos/alonsoski/bomber-awards/pages -f build_type=workflow`.

## 10. Servidor local y acceso en red (LAN)

- `npm run dev` escucha en todas las interfaces (`host: true`, `::`/`0.0.0.0`). Al 26-dic-2026 la IP local era **`192.168.1.22`** (Wi-Fi «Luis», perfil Público): `http://192.168.1.22:5173`. La IP puede cambiar.
- Firewall de Windows: ya existen reglas entrantes activas para `C:\Program Files\nodejs\node.exe` en perfil Público (TCP/UDP, cualquier puerto), así que no hace falta admin.
- El usuario tiene su propio proceso `npm run dev` activo en la terminal; no matarlo. Los servidores temporales que inicié (preview 4173, servidor de prueba 4180) ya se detuvieron.
- El servidor de desarrollo no tiene API; CORS está abierto igualmente (`cors: true`) y el acceso por IP funciona porque las IPs están permitidas por defecto en `allowedHosts` de Vite.

## 11. Verificación

- No hay tests automatizados en el repo. Lo usado fue `puppeteer-core` en `%TEMP%\pw-check` con el Chrome instalado (`C:/Program Files/Google/Chrome/Application/chrome.exe`). Si `%TEMP%\pw-check` ya no existe:
  `mkdir $env:TEMP\pw-check; cd $env:TEMP\pw-check; npm init -y; npm i puppeteer-core` y lanzar Chrome con `executablePath` + `headless: 'new'`.
- Checklist mínimo tras un cambio:
  1. `npm run build` sin errores.
  2. En navegador (local o producción): consola sin errores, sin recursos fallidos, `document.documentElement.scrollWidth === clientWidth` en 320, 390, 640, 768, 1024, 1440.
  3. Contador: 4 unidades, baja cada segundo, valores correctos frente a la hora actual, sin desbordes en móvil (2×2) ni escritorio (4 columnas).
  4. Premios: 14 tarjetas, títulos exactos, sin botones de candidatos, badge `14 categorías`.
  5. Menú móvil: abre con el botón, cierra al pulsar un enlace y con `Escape`; `aria-expanded` correcto.
  6. Si se tocó el despliegue: run de Actions en verde y URL de Pages sirviendo la versión nueva.

## 12. Convenciones para el agente

- Responder en **español**, claro y conciso; el usuario no programa necesariamente, explicar qué se hizo y cómo verlo.
- Hacer los cambios, **commit y push a `main`** (despliegue automático) salvo que el usuario pida solo local; verificar el run y el sitio en vivo.
- No commitear archivos ajenos sin preguntar (p. ej. `public/ayclogo.png`); usar `git add` selectivo si hay archivos sin trackear que no corresponden al cambio.
- No tocar `code.html` ni `screen.png`. No introducir Tailwind. Mantener el código simple, componentes funcionales y CSS con tokens.
- Mantener accesibilidad: `aria-pressed` si vuelven los botones de voto, `role="status"` en contadores dinámicos, foco visible, texto alternativo del emblema, `aria-hidden` en íconos decorativos.
- Antes de inventar contenido (candidatos, descripciones, fechas, textos), preguntar o dejarlo fuera.
- Al cerrar una sesión con cambios de estado relevantes, actualizar este `AGENT.md` y el `README.md` si corresponde.
