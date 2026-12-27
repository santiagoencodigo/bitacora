# 04-changelog.md

**Fecha:** 26 de diciembre de 2026

**Commit:** `3.1.3-10 - feat: ./projects/03-google-clone/components/ integrate switch option 3 (track icons) in main.css, index.html, imagenes.html & results.html`

---

## Anexo: Variante elegida e integración en Google Clone

Después de comparar las 9 variantes del laboratorio `switches.html`, se eligió la **variante 3: Iconos dentro de la pista (Sol y luna integrados)**. Se escogió porque mantiene la metáfora visual sol/luna que ya existía en el proyecto, mejora la accesibilidad y elimina los iconos sueltos que rodeaban al switch de Bootstrap.

### CSS añadido en `./components/main.css`

Se agregó al final del archivo el bloque que define la estructura, el track con los dos SVG y la perilla deslizante:

```css
/* =========================================
   SWITCH DE TEMA: ICONOS DENTRO DE LA PISTA
   ========================================= */

.sw {
    position: relative;
    display: inline-flex;
    align-items: center;
    cursor: pointer;
    user-select: none;
    flex-shrink: 0;
}

.sw-input {
    position: absolute;
    opacity: 0;
    width: 1px;
    height: 1px;
    pointer-events: none;
}

.sw:focus-within .sw-track {
    outline: 2px solid var(--accent-color, #2563eb);
    outline-offset: 3px;
}

.sw-track-icons .sw-track {
    width: 60px;
    height: 30px;
    background: #93c5fd;
    border-radius: 999px;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 7px;
    transition: background 0.3s ease;
    box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.15);
}

.sw-track-icons .sw-track svg {
    width: 14px;
    height: 14px;
    fill: #ffffff;
    opacity: 0.85;
    transition: opacity 0.25s ease, transform 0.25s ease;
    pointer-events: none;
    z-index: 1;
}

.sw-track-icons .sw-knob {
    position: absolute;
    top: 3px;
    left: 3px;
    width: 24px;
    height: 24px;
    background: #ffffff;
    border-radius: 50%;
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.25);
    z-index: 2;
}

.sw-track-icons .sw-input:checked + .sw-track {
    background: #1e3a8a;
}

.sw-track-icons .sw-input:checked + .sw-track .sw-knob {
    transform: translateX(30px);
}

html[data-bs-theme="dark"] .sw-track-icons .sw-track {
    box-shadow: inset 0 1px 4px rgba(0, 0, 0, 0.45);
}
```

### Cambios en `index.html`

Se reemplazó el bloque `.form-check.form-switch` dentro de `<ul class="nav-right-section">` por:

```html
<li class="d-flex align-items-center me-3">
    <label class="sw sw-track-icons">
        <input type="checkbox" class="sw-input" id="themeSwitch" role="switch" aria-label="Cambiar tema">
        <span class="sw-track">
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="5"/>
                <path d="M12 1v3M12 20v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M1 12h3M20 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
            </svg>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
            <span class="sw-knob"></span>
        </span>
    </label>
</li>
```

### Cambios en `imagenes.html`

Se reemplazó el bloque del `<nav>` por:

```html
<div class="d-flex align-items-center me-3">
    <label class="sw sw-track-icons">
        <input type="checkbox" class="sw-input" id="themeSwitch" role="switch" aria-label="Cambiar tema">
        <span class="sw-track">
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="5"/>
                <path d="M12 1v3M12 20v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M1 12h3M20 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
            </svg>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
            <span class="sw-knob"></span>
        </span>
    </label>
</div>
```

### Cambios en `results.html`

Mismo reemplazo que en `imagenes.html`:

```html
<div class="d-flex align-items-center me-3">
    <label class="sw sw-track-icons">
        <input type="checkbox" class="sw-input" id="themeSwitch" role="switch" aria-label="Cambiar tema">
        <span class="sw-track">
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="5"/>
                <path d="M12 1v3M12 20v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M1 12h3M20 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
            </svg>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
            <span class="sw-knob"></span>
        </span>
    </label>
</div>
```

### Lógica JavaScript intacta

Los tres archivos conservan el mismo `id="themeSwitch"` y el `input` sigue siendo de tipo `checkbox`, por lo que el listener `change`, el guardado en `localStorage` y el `MutationObserver` sobre `data-bs-theme` (partículas y doodle) siguen funcionando sin modificar una sola línea de JavaScript.