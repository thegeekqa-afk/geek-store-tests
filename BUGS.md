# Reporte de defectos – automation.geekqa.net

Defectos detectados durante el análisis y automatización de la suite. Cada uno tiene pruebas
con el tag `@bug`, excluidas de la ejecución por defecto. Para ejecutarlas:
`npm run test:bugs`.

| ID | Sección | Severidad | Resumen |
|----|---------|-----------|---------|
| BUG-01 | Form. Paso a Paso | Alta | Los 3 pasos se muestran a la vez |
| BUG-02 | Form. Paso a Paso | Media | Se puede avanzar con campos obligatorios vacíos o inválidos |
| BUG-03 | Formulario Avanzado | Media | Los errores de género y hobbies se muestran al cargar |
| BUG-04 | Paginación | Baja | No se indica la página activa |
| BUG-05 | Breadcrumb | Baja (a11y) | Faltan `aria-label` y `aria-current` |

---

### BUG-01 – El formulario paso a paso muestra todos los pasos simultáneamente
- **Pasos:** abrir "Form. Paso a Paso".
- **Esperado:** solo se ve el "Paso 1: Datos".
- **Actual:** se ven los pasos 1, 2 y 3 con todos sus botones.
- **Causa:** el JS alterna la clase `.step.active`, pero no existe CSS que oculte `.step:not(.active)`.
- **Prueba:** `multistep-form.cy.js › solo debe mostrar el paso activo`.

### BUG-02 – El formulario paso a paso no valida los campos `required`
- **Pasos:** sin escribir el nombre, clic en "Siguiente". O escribir `no-es-un-email` en el paso 2 y hacer clic en "Siguiente".
- **Esperado:** no se avanza y se muestra un error.
- **Actual:** avanza, y el resumen muestra `Nombre: , Email: ` o un email inválido.
- **Causa:** los botones son `type="button"` y no llaman a `checkValidity()`.
- **Pruebas:** `multistep-form.cy.js › no debe avanzar ...`.

### BUG-03 – El formulario avanzado muestra errores antes de interactuar
- **Pasos:** abrir "Formulario Avanzado".
- **Esperado:** no se muestra ningún error hasta enviar.
- **Actual:** "Selecciona tu género." y "Selecciona al menos un hobby." están visibles desde el inicio. El error de género sigue visible incluso después de un envío exitoso.
- **Causa:** ambos elementos tienen la clase `d-block`, que usa `display:block !important` y anula el `style="display:none"` inline.
- **Pruebas:** `advanced-form.cy.js › Defectos conocidos`.

### BUG-04 – La paginación no marca la página activa
- **Pasos:** en "Paginación", hacer clic en "2".
- **Esperado:** el `li.page-item` de la página 2 recibe `.active` (y `aria-current="page"`).
- **Actual:** ningún botón indica la página actual.
- **Prueba:** `pagination.cy.js › indica visualmente la página activa`.

### BUG-05 – El breadcrumb no cumple el patrón WAI-ARIA
- **Esperado:** `<nav aria-label="breadcrumb">` y `aria-current="page"` en el último ítem.
- **Actual:** no tiene ninguno de los dos atributos.
- **Pruebas:** `breadcrumb.cy.js › Accesibilidad`.

## Observaciones (no son defectos bloqueantes)
- El botón "Guardar" del modal no tiene ninguna acción.
- El Formulario Simple, cuando el email es válido, hace un submit nativo que recarga la página sin dar feedback al usuario. Al recargar, la vista vuelve a "Alert Box".
- El Formulario Paso a Paso usa `window.alert()` para confirmar el envío. Esto bloquea la interfaz y hace más difícil automatizarlo.
- Ningún control tiene atributos `data-testid`/`data-cy`. Agregarlos haría los selectores más estables.
- Las imágenes de `picsum.photos` son aleatorias y la mayoría no tiene `alt`.
