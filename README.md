# GeekQA – Suite E2E con Cypress (POM)

Suite de pruebas funcionales y cross-browser para
[automation.geekqa.net](https://automation.geekqa.net), escrita con Cypress + JavaScript
siguiendo el patrón **Page Object Model**.

## Requisitos
- Node.js 20 o superior
- Navegadores opcionales para cross-browser: Chrome, Edge y Firefox. Electron viene con Cypress.

```bash
npm ci
npm run cy:open      # modo interactivo
npm test             # toda la suite (excluye @bug) en Electron
```

## Estructura

```
cypress/
├── e2e/
│   ├── navigation/       # layout, sidebar
│   ├── components/       # un spec por componente
│   ├── forms/            # formulario simple, paso a paso y avanzado
│   └── cross-browser/    # compatibilidad del navegador + emulación de dispositivos
├── fixtures/             # datos de prueba (secciones, formularios, dispositivos, archivos)
├── pages/
│   ├── BasePage.js       # clase base: open(), section, find(), heading
│   ├── components/       # Sidebar, Layout (piezas compartidas)
│   ├── sections/         # un Page Object por sección
│   └── index.js          # punto único de importación
└── support/
    ├── commands.js       # visitApp, stubThirdPartyImages, getIframeBody, assertNoHorizontalScroll
    └── e2e.js
scripts/cross-browser.js  # matriz navegador x dispositivo
.github/workflows/        # CI con matriz de navegadores
BUGS.md                   # defectos encontrados
```

## Decisiones de diseño
- **POM por capas.** `BasePage` contiene lo común. Cada sección declara solo su `sectionId` y un
  mapa `selectors` estático: si cambia el DOM, se edita un solo archivo. Los métodos devuelven
  `this` para encadenar (`page.fillForm(user).submit()`).
- **Datos fuera del código.** Usuarios, mensajes, textos de la interfaz y dispositivos viven en
  `fixtures/`. Las pruebas data-driven se generan a partir de esos datos.
- **Determinismo, sin `cy.wait(ms)`:**
  - las imágenes de `picsum.photos` se stubbean con `cy.intercept`;
  - las animaciones CSS se desactivan en `cy.visitApp()`;
  - el autoplay del carrusel se pausa a través de la API de Bootstrap;
  - `window.alert` se captura con `cy.on('window:alert')`.
- **Selectores:** se usan `id` y atributos semánticos. El sitio no tiene `data-cy`, y agregarlos se
  recomienda en `BUGS.md`.
- **Tags con `@cypress/grep`:** `@smoke`, `@regression`, `@components`, `@forms`, `@navigation`,
  `@cross-browser`, `@responsive`, `@a11y`, `@slow`, `@external` y `@bug`.
- **Defectos conocidos** con tag `@bug`. Se excluyen por defecto (`expose.grepTags: '-@bug'`) para
  que el pipeline quede en verde mientras se corrigen, sin perder las pruebas que los describen.
- **Retries** solo en `cypress run` (2), reporte HTML con Mochawesome y ESLint con
  `eslint-plugin-cypress`.

## Scripts

| Script | Descripción |
|--------|-------------|
| `npm test` | Suite completa, sin `@bug` |
| `npm run test:smoke` | Solo `@smoke` |
| `npm run test:regression` | Regresión |
| `npm run test:forms` / `test:components` | Por carpeta |
| `npm run test:bugs` | Solo defectos conocidos (se espera que fallen) |
| `npm run test:chrome` / `test:edge` / `test:firefox` / `test:electron` | Suite en un navegador |
| `npm run test:mobile` / `test:tablet` | Suite completa emulando iPhone 14 / iPad Pro |
| `npm run test:responsive` | Todos los perfiles de `devices.json` en el navegador actual |
| `npm run test:cross-browser` | Matriz `@smoke`: Chrome, Edge, Firefox y Electron × laptop, iPhone 14 |
| `npm run test:cross-browser:full` | Matriz completa: todas las pruebas × 5 dispositivos |
| `npm run lint` | ESLint |

Filtros ad hoc:

```bash
npx cypress run --expose grepTags="@forms+@smoke"
npx cypress run --expose grep="Modal"
npx cypress run --browser firefox --expose device=pixel-7
node scripts/cross-browser.js --browsers chrome,firefox --devices ipad-pro --tags @forms
```

## Cross-browser
1. **Navegadores reales:** Chrome, Edge, Firefox y Electron, con `--browser`. El script
   `scripts/cross-browser.js` detecta cuáles están instalados, ejecuta la matriz y genera un reporte
   por combinación en `cypress/reports/<browser>-<device>/`.
2. **Emulación de dispositivos:** `--expose device=<nombre>` aplica el viewport y el `userAgent` del
   perfil definido en `fixtures/devices.json` a toda la ejecución.
3. **Spec responsive:** recorre todos los perfiles y valida layout (sidebar apilado o lateral según el
   breakpoint `md` de Bootstrap), ausencia de scroll horizontal, modal, carrusel y formularios.
4. **Spec de compatibilidad:** valida el soporte de los tipos de input, las features CSS (3D
   transforms, sticky), las APIs de validación y archivos, la inicialización de Bootstrap y la
   fuente de iconos.
5. **CI:** `.github/workflows/cypress.yml` ejecuta la matriz navegador × dispositivo en la imagen
   oficial `cypress/browsers`.

> **Safari/WebKit:** Cypress lo soporta de forma experimental. Para habilitarlo, instala
> `playwright-webkit`, agrega `experimentalWebKitSupport: true` y ejecuta con `--browser webkit`.

> **Iframe cross-origin:** para leer el contenido de `example.com` se usa
> `chromeWebSecurity: false`, que solo funciona en Chromium. En Firefox esa prueba se omite
> automáticamente (`{ browser: { family: 'chromium' } }`).

## Reportes
Después de `cypress run`, el reporte HTML queda en `cypress/reports/index.html`. Las capturas de los
fallos van incrustadas en el reporte.
