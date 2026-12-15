# Defect report – automation.geekqa.net

Defects found while analysing and automating the site. Each one is covered by tests tagged
`@bug`, which are excluded from the default run. Run them with `npm run test:bugs`.

| ID | Section | Severity | Summary |
|----|---------|----------|---------|
| BUG-08 | Simple & Advanced forms | Medium | Email validation accepts a space in the local part |
| BUG-07 | Layout (mobile) | High | On viewports < 768px the sticky sidebar covers the section content |
| BUG-01 | Multi-step form | High | All 3 steps are displayed at the same time |
| BUG-02 | Multi-step form | Medium | Can move forward with empty or invalid required fields |
| BUG-03 | Advanced form | Medium | Gender and hobbies errors are shown on page load |
| BUG-06 | Text & Multimedia | Low | Flip-card containers collapse to 0px height |
| BUG-04 | Pagination | Low | The active page is not highlighted |
| BUG-05 | Breadcrumb | Low (a11y) | Missing `aria-label` and `aria-current` |

---

### BUG-08 – Email validation accepts a space in the local part
- **Steps:** on "Formulario Simple" or "Formulario Avanzado", enter `user name@mail.com` as the
  email and submit.
- **Expected:** the native HTML5 `type="email"` pattern rejects a local part containing a space,
  and the field is marked `:invalid`.
- **Actual:** the field is accepted as `:valid` and the form submits successfully.
- **Tests:** `simple-form.cy.js` and `advanced-form.cy.js` › "Known defects".

### BUG-07 – The sidebar covers the content on mobile and portrait tablets
- **Steps:** open the site on a viewport narrower than 768px (iPhone 14, Pixel 7, iPad Mini
  portrait…), go to "Modal" or "Formulario Avanzado" and scroll to the controls.
- **Expected:** the section content can be seen and used.
- **Actual:** `#sidebar` is `position: sticky; top: 0; min-height: 100vh` and has a white
  background. Once the columns stack, it stays pinned over the whole viewport and covers the
  content, so the "Abrir Modal" button and the form inputs cannot be clicked.
- **Suggested fix:** apply `position: sticky` and `min-height: 100vh` only from the `md`
  breakpoint up, or turn the sidebar into an offcanvas/collapsible menu on small screens.
- **Tests:** `responsive.cy.js` › "keeps section content reachable", "fits the modal inside the
  viewport" and "completes the advanced form" on the stacked device profiles.

### BUG-01 – The multi-step form displays every step at once
- **Steps:** open "Form. Paso a Paso".
- **Expected:** only "Paso 1: Datos" is visible.
- **Actual:** steps 1, 2 and 3 are visible together, with all their buttons.
- **Root cause:** the JS toggles `.step.active`, but no CSS rule hides `.step:not(.active)`.
- **Test:** `multistep-form.cy.js` › "displays only the active step".

### BUG-02 – The multi-step form does not validate required fields
- **Steps:** click "Siguiente" with an empty name, or type `not-an-email` on step 2 and click
  "Siguiente".
- **Expected:** the step does not advance and an error is displayed.
- **Actual:** it advances, and the summary shows `Nombre: , Email: ` or the invalid email.
- **Root cause:** the buttons are `type="button"` and never call `checkValidity()`.
- **Tests:** `multistep-form.cy.js` › "does not move to step …".

### BUG-03 – The advanced form shows errors before any interaction
- **Steps:** open "Formulario Avanzado".
- **Expected:** no error is displayed until the form is submitted.
- **Actual:** "Selecciona tu género." and "Selecciona al menos un hobby." are visible from the
  start. The gender error stays visible even after a successful submission.
- **Root cause:** both elements have the `d-block` class (`display:block !important`), which
  overrides the inline `style="display:none"`.
- **Tests:** `advanced-form.cy.js` › "Known defects".

### BUG-06 – Flip-card containers have no height
- **Steps:** open "Texto & Multimedia" and inspect `.flip-card`.
- **Expected:** the card reserves the height of its content (~100px).
- **Actual:** `.flip-card` measures 150×0 px because both faces are `position:absolute`. The
  content overflows into the surrounding layout and the card itself cannot be clicked: only its
  faces can.
- **Suggested fix:** give `.flip-card-inner` an explicit height or keep one face in the normal flow.
- **Test:** `flip-cards.cy.js` › "reserves layout height for the card content".

### BUG-04 – Pagination does not highlight the active page
- **Steps:** in "Paginación", click "2".
- **Expected:** the page 2 `li.page-item` gets `.active` (and `aria-current="page"`).
- **Actual:** no button indicates the current page.
- **Test:** `pagination.cy.js` › "highlights the active page".

### BUG-05 – The breadcrumb does not follow the WAI-ARIA pattern
- **Expected:** `<nav aria-label="breadcrumb">` and `aria-current="page"` on the last item.
- **Actual:** neither attribute is present.
- **Tests:** `breadcrumb.cy.js` › "Accessibility".

## Observations (not blocking)
- The modal "Guardar" button has no action bound.
- On a valid email, the simple form performs a native submit that reloads the page without any
  feedback to the user. After the reload the view goes back to "Alert Box".
- The multi-step form confirms the submission with `window.alert()`, which blocks the UI and is
  harder to automate.
- No control has `data-testid`/`data-cy` attributes. Adding them would make selectors more stable.
- The `picsum.photos` images are random and most of them have no `alt` text.
- `example.com`, embedded in the iframe, states it should not be relied on for testing. A
  self-hosted page would be more stable.
