# Evidencia REA — Dark Academia (preview público)

Análisis hecho con **REA 7.2.0** (`capture_browser_scenario` / CLI `capture-browser-scenario`) sobre el preview público <https://skillsui.app/previews/dark-academia.html>. Los archivos pagos de skillsui.app (`SKILL.md` / `DESIGN.md`) **no** fueron accedidos.

## Archivos

| Archivo | Qué es |
|---|---|
| `../INSTRUCCIONES-ecommerce-pociones.md` | **Documento principal**: tokens, anatomía, traducción a la tienda y prompt de construcción |
| `captura-desktop-1440.png` | Captura 1440×1000 (Chrome 159, headless, reduced motion) |
| `captura-mobile-390.png` | Captura 390×844 mobile |
| `dom-desktop.html` | DOM renderizado completo (incluye `<style>` y `<script>` inline) |
| `estilos-preview.css` | CSS extraído del preview (30 KB, comentado) |
| `scripts-preview.js` | JS inline extraído (paletas, reveal, sello, índice mobile) |
| `accessibility-desktop.txt` | Árbol de accesibilidad capturado por REA |
| `tokens-dark-academia.json` | Paletas, tipografía, espaciado y easings medidos |
| `captura-desktop-evidence.json` | Evidencia completa REA desktop (`ev_b307aaa1e…`) |
| `captura-mobile-evidence.json` | Evidencia completa REA mobile (`ev_25b0b1d1f…`) |

## Reproducir

```bash
# El registro MCP de REA quedó en la config de OpenCode (usar en una sesión nueva).
# Para una captura puntual por CLI (requiere Node ≥ 24.22.1; ver nota en README de REA):
npx -y rea-agents@7.2.0 capture-browser-scenario ./scenario.json --detail complete --json > captura.json
```

Escenario usado: `browser.mode = "launch"`, `executable_path = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"`, `start_url = https://skillsui.app/previews/dark-academia.html`, viewport 1440×1000 (desktop) / 390×844 (mobile), `reduced_motion: "reduce"`, `actions: wait_for_timeout`, `capture.at_end: ["screenshot","dom","url","accessibility"]`.

## Licencias / límites

- Textos, ilustraciones SVG y código del preview son de skillsui.app / sus autores: se usaron solo como evidencia de análisis; no reutilizar literalmente en la tienda.
- Fuentes Cormorant Garamond y EB Garamond: Google Fonts (SIL OFL). Iconos Phosphor Light (MIT) en el preview; en el proyecto se usa `lucide-react` (ISC).
