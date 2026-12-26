# 03-changelog.md

**Fecha:** 25 de diciembre de 2026

**Commit:** `3.1.3-9 - docs: ./projects/03-google-clone/components/ add switches.html & 02-changelog.md (theme switch lab)`

---

## Resumen

Se creó un archivo de laboratorio (`switches.html`) para explorar distintas implementaciones visuales y de accesibilidad para el botón de cambio de tema (`themeSwitch`) usado en `index.html`, `imagenes.html` y `results.html` del proyecto **Google Clone**.

El objetivo no fue cambiar todavía la lógica de tema, sino aislar el componente en un entorno mínimo para comparar 9 variantes de interruptores y elegir la mejor candidata para reemplazar el `.form-check.form-switch` actual de Bootstrap.

---

## 1. Análisis de la implementación actual

En los tres HTML del proyecto el switch está construido así:

```html
<div class="d-flex align-items-center">
    <i class="bi bi-sun-fill me-2 theme-icon"></i>
    <div class="form-check form-switch mb-0 me-3">
        <input class="form-check-input" type="checkbox" id="themeSwitch" style="cursor: pointer;">
    </div>
    <i class="bi bi-moon-fill me-3 theme-icon"></i>
</div>
```

La lógica asociada en JavaScript:

```javascript
const themeSwitch = document.getElementById('themeSwitch');
const htmlElement = document.documentElement;

if (localStorage.getItem('theme') === 'dark') {
    htmlElement.setAttribute('data-bs-theme', 'dark');
    if (themeSwitch) themeSwitch.checked = true;
}

if (themeSwitch) {
    themeSwitch.addEventListener('change', function() {
        if (this.checked) {
            htmlElement.setAttribute('data-bs-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        } else {
            htmlElement.setAttribute('data-bs-theme', 'light');
            localStorage.setItem('theme', 'light');
        }
    });
}
```

### Puntos fuertes

| Aspecto | Detalle |
|---|---|
| Compatibilidad | Usa un `<input type="checkbox">` nativo, por lo que `change` y `localStorage` funcionan sin dependencias extra. |
| Integración | Se apoya en Bootstrap 5 para el estilo base y el estado `checked`. |
| Cambio global | El `MutationObserver` ya reacciona a `data-bs-theme` para partículas y doodle. |

### Oportunidades de mejora

| Problema | Mejora propuesta |
|---|---|
| Iconos sol/luna fuera del switch y sin estado activo | Integrar iconos dentro de la pista o en la perilla, o usar un track de cielo día/noche. |
| Aspecto genérico de Bootstrap | Personalizar track, perilla y transición usando variables CSS del proyecto. |
| Falta `role="switch"` y `aria-label` | Agregar atributos ARIA para que lectores de pantalla anuncien "switch" en lugar de "checkbox". |
| Área clicable reducida y `style="cursor:pointer"` en línea | Aumentar a un mínimo de 48 x 28 px y mover estilos a CSS. |
| Bloque HTML duplicado en 3 archivos con márgenes distintos | Extraer una estructura idéntica y reutilizable manteniendo `id="themeSwitch"`. |

---

## 2. Archivo creado: `switches.html`

`switches.html` es un archivo autónomo, sin Bootstrap ni librerías externas, que define variables CSS para tema claro y oscuro (`data-theme="light|dark"`) y muestra 9 variantes de interruptor sincronizadas entre sí.

Todas las variantes (excepto la novena) usan la misma base accesible:

```html
<label class="sw">
    <input type="checkbox" class="sw-input" data-theme-switch role="switch" aria-label="Cambiar tema">
    <span class="sw-track"></span>
</label>
```

El `input` real queda oculto visualmente pero conserva foco, teclado y semántica de formulario.

### Catálogo de variantes incluido en `switches.html`

| # | Variante | Clase CSS | Descripción | Uso recomendado |
|---|---|---|---|---|
| 1 | Bootstrap actual (réplica) | `.sw-bootstrap` | Píldora gris/azul con perilla blanca, equivalente a `.form-check.form-switch`. | Línea base de comparación. |
| 2 | Píldora deslizante | `.sw-pill` | Track redondeado con animación elástica en la perilla. | Reemplazo directo y limpio del actual. |
| 3 | Iconos en la pista | `.sw-track-icons` | Sol y luna en SVG dentro del track; la perilla se desliza encima. | Si quieres mantener la metáfora sol/luna sin iconos externos. |
| 4 | Perilla con icono | `.sw-knob-icon` | La perilla contiene un icono que cambia de color y rota. | Interfaz compacta y moderna. |
| 5 | Cielo día/noche | `.sw-sky` | Track con degradado de cielo, sol amarillo que pasa a luna y estrellas CSS. | Protagonismo visual en la cabecera. |
| 6 | Texto dual | `.sw-dual-label` | Muestra `DIA` y `NOCHE` dentro del track. | Máxima claridad cuando los iconos no bastan. |
| 7 | Línea minimalista | `.sw-minimal-line` | Línea base con punto deslizante. | Cabeceras muy limpias y discretas. |
| 8 | Neumórfico | `.sw-neumorphic` | Sombras internas/externas suaves. | Solo si el resto del sitio usa ese estilo. |
| 9 | Botón `role="switch"` | `button.sw-button-role` | Sin checkbox; usa `aria-checked` y listener de `click`. | Si se prefiere control 100% por JS. |

---

## 3. Sincronización y lógica del laboratorio

En `switches.html` todos los switches comparten el atributo `data-theme-switch` y se sincronizan con esta función:

```javascript
function aplicarTema(tema) {
    html.setAttribute('data-theme', tema);
    const esOscuro = tema === 'dark';
    checkboxes.forEach(cb => { cb.checked = esOscuro; });
    nativeBtn.setAttribute('aria-checked', String(esOscuro));
    themeLabel.textContent = esOscuro ? 'DARK' : 'LIGHT';
    localStorage.setItem('theme-lab', tema);
}
```

Al hacer clic en cualquiera de las 9 variantes:
- Se actualiza `data-theme` en `<html>`.
- Se actualizan todos los demás switches.
- Se guarda el estado en `localStorage` bajo la clave `theme-lab`.

---

## 4. Cómo integrar la variante elegida en Google Clone

Para migrar sin romper la lógica existente de `data-bs-theme`, `themeSwitch` y `localStorage`:

1. Elegir una variante de `switches.html` y copiar su CSS a `./components/main.css`.
2. Reemplazar el bloque `.form-check.form-switch` en `index.html`, `imagenes.html` y `results.html` por la nueva estructura, manteniendo `id="themeSwitch"`.
3. Añadir en el `<input>` los atributos `role="switch"` y `aria-label="Cambiar tema"`.
4. Mantener intacto el listener `change` actual en JavaScript.

Ejemplo de reemplazo con la variante 3 (iconos en la pista):

```html
<label class="sw sw-track-icons" aria-label="Cambiar tema">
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
```

---

> Ahora debo escoger.