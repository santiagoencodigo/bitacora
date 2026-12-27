# changelog

**Fecha:** 2026-12-26  
**Commit:** `3-1 - feat: sitemap/ update sitemap.html, main.js & sitemap.css with data.js`

## Resumen

En este cambio se conectó el grafo del sitemap con la base de datos unificada de proyectos (`data.js`) y se eliminó la duplicación de datos que existía en `main.js`. Además, se reemplazó la generación de enlaces por una sola coincidencia de keyword por un sistema con frecuencia, peso y límite de conexiones para evitar la maraña visual. También se añadieron jerarquía visual por tipo y grado, foco tipo Obsidian, corrección de arrastre contra clic, tooltip mejorado, controles de zoom, búsqueda, filtros y leyenda, y se limpiaron los estilos y la estructura HTML.

## Tabla de contenido

1. [Objetivo inicial](#objetivo-inicial)
2. [Qué se hizo](#qué-se-hizo)
3. [Explicación detallada del código](#explicación-detallada-del-código)
   - [Validación de datos y configuración en main.js](#validación-de-datos-y-configuración-en-mainjs)
   - [Normalización de keywords y URLs en main.js](#normalización-de-keywords-y-urls-en-mainjs)
   - [Mapeo de proyectos a nodos de D3 en main.js](#mapeo-de-proyectos-a-nodos-de-d3-en-mainjs)
   - [Generación inteligente de enlaces en main.js](#generación-inteligente-de-enlaces-en-mainjs)
   - [Jerarquía visual, radios y paleta en main.js](#jerarquía-visual-radios-y-paleta-en-mainjs)
   - [Simulación de fuerzas y dibujo del grafo en main.js](#simulación-de-fuerzas-y-dibujo-del-grafo-en-mainjs)
   - [Tooltip, hover y drag contra clic en main.js](#tooltip-hover-y-drag-contra-clic-en-mainjs)
   - [Zoom, fit to content y búsqueda en main.js](#zoom-fit-to-content-y-búsqueda-en-mainjs)
   - [Estilos principales en sitemap.css](#estilos-principales-en-sitemapcss)
   - [Estructura y scripts en sitemap.html](#estructura-y-scripts-en-sitemaphtml)
4. [Notas finales y mantenimiento](#notas-finales-y-mantenimiento)

---

## Objetivo inicial

La idea era dejar de mantener los proyectos escritos a mano dentro de `main.js` y usar el archivo `data.js` como única fuente de verdad para alimentar el grafo. Al pasar de 14 nodos a decenas de proyectos y notas, conectar dos nodos con solo compartir una keyword genérica generaba demasiadas líneas y el grafo se volvía ilegible. El objetivo fue escalar el grafo manteniendo el estilo Obsidian sin perder claridad, corregir los problemas de interacción que aparecieron con el volumen de datos y dejar la base lista para seguir agregando proyectos sin tocar la lógica cada vez.

---

## Qué se hizo

- Se eliminó `fallbackProjects` de `main.js` y se dejó una validación estricta de `baseDatosProyectos`.
- Se normalizaron las keywords y las URLs de los proyectos.
- Se creó un sistema de enlaces inteligentes usando frecuencia de keywords, Jaccard, peso tipo IDF y un límite máximo de conexiones por nodo.
- Se clasificaron los nodos en proyecto, documentación y nota, con color y tamaño según su grado de conexión.
- Se recalibró la simulación de fuerzas y se implementó un `fitView` real para el botón de centrar.
- Se corrigió el bug que abría enlaces al arrastrar nodos.
- Se mejoró el tooltip para que sea clickeable y muestre chips de keywords limitados.
- Se añadieron controles de zoom, búsqueda, filtros por tipo, contador de nodos y leyenda.
- Se limpió `sitemap.css` y se centralizaron estilos que antes se inyectaban desde JavaScript.
- Se actualizó `sitemap.html` con carga diferida, etiquetas semánticas, accesibilidad y orden correcto de scripts.

---

## Explicación detallada del código

### Validación de datos y configuración en main.js

Primero se definen los parámetros ajustables del grafo y se valida que `data.js` haya cargado antes de continuar. Si no existe `baseDatosProyectos`, se muestra un aviso dentro del contenedor y se corta la ejecución.

```javascript
// Objeto central para ajustar el comportamiento sin tocar la lógica
const CONFIG = {
    maxLinksPorNodo: 5,        // Limita cuántas conexiones puede tener un nodo
    genericaMin: 5,            // A partir de esta frecuencia una keyword se considera genérica
    genericaRatio: 0.10,       // También se considera genérica si pasa este porcentaje del total
    jaccardGenericas: 0.35,    // Si solo comparten genéricas, se exige esta similitud mínima
    dragThreshold: 4           // Píxeles de movimiento para distinguir arrastre de clic
};

// Validación: data.js debe estar cargado antes que main.js
if (
    typeof baseDatosProyectos === 'undefined' ||
    !Array.isArray(baseDatosProyectos) ||
    baseDatosProyectos.length === 0
) {
    console.error(
        'No se encontró baseDatosProyectos. Asegúrate de cargar data.js antes de main.js en sitemap.html.'
    );
    const cont = document.getElementById('graph-container');
    if (cont) {
        cont.innerHTML =
            '<div style="padding:40px;color:#ccc;font-family:Inter,sans-serif">No se pudo cargar <code>data.js</code>. Revisa la consola.</div>';
    }
    throw new Error('baseDatosProyectos no disponible');
}
```

---

### Normalización de keywords y URLs en main.js

Las keywords pueden venir como arreglo, string separado por comas o con `#`. Esta función las unifica en minúsculas, sin tildes, sin duplicados y sin símbolos.

```javascript
function parseKeywords(raw) {
    // Acepta arreglo o string y lo vuelve iterable
    const list = Array.isArray(raw) ? raw : [raw];
    const set = new Set();

    list.forEach(item => {
        // Separa por comas, espacios o numeral
        String(item || '')
            .split(/[,\s#]+/)
            .forEach(part => {
                // Limpia, pasa a minúsculas y quita tildes con normalización NFD
                const k = part
                    .trim()
                    .toLowerCase()
                    .normalize('NFD')
                    .replace(/[\u0300-\u036f]/g, '');
                if (k) set.add(k);
            });
    });

    return [...set];
}
```

También se normalizan las URLs absolutas de GitHub Pages a rutas relativas y se detecta si un enlace corresponde a documentación.

```javascript
function normalizarUrl(url) {
    if (!url) return null;
    const base = 'https://santiagoencodigo.github.io/bitacora/';
    // Si la URL apunta al propio sitio, se convierte en relativa
    if (typeof url === 'string' && url.startsWith(base)) {
        return './' + url.slice(base.length);
    }
    return url;
}

function esUrlDoc(url) {
    if (!url) return false;
    // Detecta archivos markdown o rutas de GitHub tipo blob/tree
    return (
        /\.md($|\?)/i.test(url) ||
        /github\.com\/[^/]+\/[^/]+\/(blob|tree)\//i.test(url)
    );
}
```

---

### Mapeo de proyectos a nodos de D3 en main.js

Cada elemento de `baseDatosProyectos` se transforma en un nodo con los campos que espera D3 y se clasifica según si tiene proyecto, documentación o ninguno.

```javascript
const projectData = baseDatosProyectos.map((p, index) => {
    const url = normalizarUrl(p.url || null);
    const urlEsDoc = esUrlDoc(p.url);

    // Si viene urlDoc explícito se usa; si no, se decide según la URL principal
    const urlDoc = p.urlDoc
        ? normalizarUrl(p.urlDoc)
        : (urlEsDoc ? url : null);

    const urlProyecto = p.urlProyecto
        ? normalizarUrl(p.urlProyecto)
        : (urlEsDoc ? null : url);

    return {
        id: index + 1, // ID numérico secuencial requerido por la simulación
        nombre: p.title || p.nombre || `Proyecto ${index + 1}`,
        descripcion: p.description || p.descripcion || '',
        imagen: normalizarUrl(p.image || p.imagen) || './assets/img/icons/01-mi-yo-creado-por-paint.jpg',
        urlDoc,
        urlProyecto,
        keywords: parseKeywords(p.keywords),
        category: p.category || '',
        aliases: Array.isArray(p.aliases) ? p.aliases : [],
        // Tipo usado para color y filtros
        tipo: urlProyecto ? 'proyecto' : (urlDoc ? 'doc' : 'nota')
    };
});
```

---

### Generación inteligente de enlaces en main.js

Esta es la parte que evita la maraña. Primero cuenta cuántas veces aparece cada keyword. Luego, para cada pareja de nodos, calcula keywords compartidas, específicas y genéricas, y el índice de Jaccard. Solo crea enlace si comparten al menos una keyword específica o si comparten varias genéricas con suficiente similitud. Finalmente asigna un peso tipo IDF y limita las conexiones por nodo.

```javascript
function generarEnlacesInteligentes(nodos) {
    const total = nodos.length;

    // Frecuencia de cada keyword en todo el conjunto
    const freq = new Map();
    nodos.forEach(n =>
        n.keywords.forEach(k => freq.set(k, (freq.get(k) || 0) + 1))
    );

    // Umbral para considerar una keyword como genérica
    const umbralGenerica = Math.max(
        CONFIG.genericaMin,
        total * CONFIG.genericaRatio
    );
    const esGenerica = k => (freq.get(k) || 0) > umbralGenerica;

    const candidatos = [];

    // Compara todas las parejas de nodos
    for (let i = 0; i < nodos.length; i++) {
        for (let j = i + 1; j < nodos.length; j++) {
            const a = nodos[i];
            const b = nodos[j];

            const setB = new Set(b.keywords);
            const shared = a.keywords.filter(k => setB.has(k));
            if (shared.length === 0) continue;

            const especificas = shared.filter(k => !esGenerica(k));
            const genericas = shared.filter(k => esGenerica(k));

            // Jaccard = intersección / unión
            const union = new Set([...a.keywords, ...b.keywords]).size;
            const jaccard = union ? shared.length / union : 0;

            // Regla anti-ruido
            const valido =
                especificas.length >= 1 ||
                (genericas.length >= 2 && jaccard >= CONFIG.jaccardGenericas);

            if (!valido) continue;

            // Peso IDF: keywords raras pesan más que las comunes
            const weight = shared.reduce((acc, k) => {
                const f = freq.get(k) || 1;
                return acc + Math.log(total / f);
            }, 0);

            candidatos.push({
                source: a.id,
                target: b.id,
                shared,
                weight: Number(weight.toFixed(2))
            });
        }
    }

    // Ordena de mayor a menor peso y corta conexiones por nodo
    candidatos.sort((x, y) => y.weight - x.weight);

    const grado = new Map();
    const resultado = [];

    for (const link of candidatos) {
        const gs = grado.get(link.source) || 0;
        const gt = grado.get(link.target) || 0;

        if (gs >= CONFIG.maxLinksPorNodo || gt >= CONFIG.maxLinksPorNodo) {
            continue;
        }

        resultado.push(link);
        grado.set(link.source, gs + 1);
        grado.set(link.target, gt + 1);
    }

    return resultado;
}
```

---

### Jerarquía visual, radios y paleta en main.js

Después de generar los enlaces se calcula el grado de cada nodo. El radio crece con la raíz cuadrada del grado normalizado para que los nodos más conectados se vean más grandes sin crecer de forma desproporcionada. La paleta separa proyecto, documentación y nota.

```javascript
// Grado de cada nodo según cuántos enlaces tiene
const degreeMap = new Map();
links.forEach(l => {
    degreeMap.set(l.source, (degreeMap.get(l.source) || 0) + 1);
    degreeMap.set(l.target, (degreeMap.get(l.target) || 0) + 1);
});

nodes.forEach(n => {
    n.degree = degreeMap.get(n.id) || 0;
});

const maxDegree = Math.max(1, ...nodes.map(n => n.degree));

// Radio entre 9px y 22px
function nodeRadius(d) {
    const ratio = Math.sqrt((d.degree || 0) / maxDegree);
    return 9 + ratio * 13;
}

// Colores por tipo de nodo
const PALETA = {
    proyecto: { fill: '#102A43', stroke: '#38BDF8' },
    doc:      { fill: '#0F2E24', stroke: '#34D399' },
    nota:     { fill: '#231A36', stroke: '#A78BFA' }
};

function paletaNodo(d) {
    return PALETA[d.tipo] || PALETA.nota;
}
```

---

### Simulación de fuerzas y dibujo del grafo en main.js

La simulación usa fuerzas más suaves y fuerzas de atracción al centro para que el grafo no colapse cuando hay muchos nodos.

```javascript
const simulation = d3.forceSimulation(nodes)
    .force(
        'link',
        d3.forceLink(links)
            .id(d => d.id)
            // Enlaces más pesados quedan un poco más lejos y más firmes
            .distance(l => 70 + Math.min(l.weight || 1, 3) * 20)
            .strength(l => 0.08 + Math.min((l.weight || 1) * 0.02, 0.2))
    )
    .force('charge', d3.forceManyBody().strength(-180).distanceMax(500))
    .force('center', d3.forceCenter(viewW / 2, viewH / 2))
    .force('x', d3.forceX(viewW / 2).strength(0.05))
    .force('y', d3.forceY(viewH / 2).strength(0.05))
    .force('collision', d3.forceCollide().radius(d => nodeRadius(d) + 14))
    .alphaDecay(0.02)
    .velocityDecay(0.4);
```

El grosor y la opacidad base de los enlaces se calculan a partir del peso para que las conexiones más importantes se noten sin saturar.

```javascript
function baseLinkOpacity(d) {
    const w = Math.min(d.weight || 1, 6);
    return 0.06 + w * 0.018;
}

function baseLinkWidth(d) {
    const w = Math.min(d.weight || 1, 6);
    return 0.8 + w * 0.15;
}

function applyBaseLinkStyles() {
    linkElements
        .style('stroke', '#4A4A5A')
        .style('stroke-opacity', d => baseLinkOpacity(d))
        .style('stroke-width', d => baseLinkWidth(d));
}
```

---

### Tooltip, hover y drag contra clic en main.js

El tooltip se posiciona cerca del puntero y se limita en pantalla. Muestra imagen, título, descripción, hasta seis keywords con un indicador `+N` y los botones de documentación o proyecto.

```javascript
function showTooltip(event, d) {
    const hasProject = !!(d.urlProyecto && d.urlProyecto !== '');
    const hasDoc = !!(d.urlDoc && d.urlDoc !== '');

    // Solo se muestran las primeras 6 keywords
    const visibles = (d.keywords || []).slice(0, 6);
    const extra = (d.keywords || []).length - visibles.length;

    const kwsHtml = visibles.length
        ? `<div class="tooltip-keywords">
             ${visibles.map(k => `<span class="kw">#${k}</span>`).join('')}
             ${extra > 0 ? `<span class="kw-more">+${extra}</span>` : ''}
           </div>`
        : '';

    tooltip.innerHTML = `
        <img class="tooltip-img" src="${d.imagen}" alt="${d.nombre}" loading="lazy" onerror="this.classList.add('error')" />
        <div class="tooltip-title">${d.nombre}</div>
        <div class="tooltip-desc">${d.descripcion}</div>
        ${kwsHtml}
        <div class="tooltip-buttons">
            ${hasDoc ? `<a href="${d.urlDoc}" target="_blank" rel="noopener">Documentación</a>` : ''}
            ${hasProject ? `<a href="${d.urlProyecto}" target="_blank" rel="noopener">Proyecto</a>` : ''}
            ${!hasProject && !hasDoc ? '<span class="disabled">Sin enlaces</span>' : ''}
        </div>
    `;

    tooltip.classList.add('visible');
    positionTooltip(event);
}
```

El hover atenúa los nodos que no son vecinos del nodo activo y resalta los enlaces conectados. Además se usa un temporizador para permitir mover el mouse al tooltip sin que desaparezca.

```javascript
nodeGroups
    .on('mouseenter', function (event, d) {
        cancelRestore();

        const neighbors = getNeighbors(d.id);

        // Nodos no vecinos bajan a 0.12 de opacidad
        nodeGroups.style('opacity', nd => {
            if (nd.id === d.id || neighbors.has(nd.id)) return 1;
            return 0.12;
        });

        // Enlaces: conectados al nodo activo resaltan, los demás casi desaparecen
        linkElements
            .style('stroke', l => {
                const s = endpointId(l.source);
                const t = endpointId(l.target);
                return (s === d.id || t === d.id) ? '#c0c0d0' : '#4A4A5A';
            })
            .style('stroke-opacity', l => {
                const s = endpointId(l.source);
                const t = endpointId(l.target);
                const connected = s === d.id || t === d.id;
                const between = neighbors.has(s) && neighbors.has(t);
                if (connected) return 0.9;
                if (between) return 0.3;
                return 0.025;
            });

        showTooltip(event, d);
    })
```

El arrastre se distingue del clic con una bandera que se activa cuando el puntero se mueve más de `CONFIG.dragThreshold` píxeles. Si hubo arrastre, el clic se ignora.

```javascript
let dragMoved = false;
let dragStartPoint = null;

function dragstarted(event, d) {
    dragMoved = false;
    dragStartPoint = { x: event.x, y: event.y };

    if (!event.active) simulation.alphaTarget(0.25).restart();
    d.fx = d.x;
    d.fy = d.y;
}

function dragged(event, d) {
    if (dragStartPoint) {
        const dist = Math.hypot(
            event.x - dragStartPoint.x,
            event.y - dragStartPoint.y
        );
        // Si se mueve más del umbral, ya es arrastre y no clic
        if (dist > CONFIG.dragThreshold) dragMoved = true;
    }
    d.fx = event.x;
    d.fy = event.y;
}
```

---

### Zoom, fit to content y búsqueda en main.js

`fitView` calcula el rectángulo que contiene todos los nodos y ajusta la transformación de zoom para encuadrarlos con padding.

```javascript
function fitView(duration = 700) {
    if (!nodes.length) return;

    const padding = 80;

    // Coordenadas actuales de todos los nodos
    const xs = nodes.map(d => d.x).filter(Number.isFinite);
    const ys = nodes.map(d => d.y).filter(Number.isFinite);
    if (!xs.length || !ys.length) return;

    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);

    const graphW = Math.max(1, maxX - minX);
    const graphH = Math.max(1, maxY - minY);

    // Escala limitada para no acercar o alejar de más
    const scale = Math.min(
        1.6,
        Math.max(
            0.35,
            Math.min(
                (viewW - padding * 2) / graphW,
                (viewH - padding * 2) / graphH
            )
        )
    );

    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;

    const transform = d3.zoomIdentity
        .translate(viewW / 2, viewH / 2)
        .scale(scale)
        .translate(-cx, -cy);

    svg.transition().duration(duration).call(zoom.transform, transform);
}
```

La búsqueda y los filtros comparan texto normalizado contra nombre, descripción, categoría, keywords y aliases. Los nodos que no coinciden bajan a opacidad `0.08` y el contador muestra visibles sobre total y conexiones.

```javascript
function normalizeText(str) {
    return String(str || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
}

function aplicarFiltro() {
    const q = normalizeText(currentQuery);

    const visibles = nodes.filter(n => {
        const matchTipo = currentFilter === 'all' || n.tipo === currentFilter;
        if (!matchTipo) return false;
        if (!q) return true;

        const texto = normalizeText([
            n.nombre,
            n.descripcion,
            n.category,
            (n.keywords || []).join(' '),
            (n.aliases || []).join(' ')
        ].join(' '));

        return texto.includes(q);
    });

    const visiblesIds = new Set(visibles.map(n => n.id));
    const filtrando = q.length > 0 || currentFilter !== 'all';

    nodeGroups.style('opacity', d => {
        if (!filtrando) return 1;
        return visiblesIds.has(d.id) ? 1 : 0.08;
    });

    linkElements
        .style('stroke-opacity', l => {
            const s = endpointId(l.source);
            const t = endpointId(l.target);
            if (!filtrando) return baseLinkOpacity(l);
            if (visiblesIds.has(s) && visiblesIds.has(t)) return 0.65;
            return 0.02;
        });

    updateGraphStats(visibles.length);
}
```

---

### Estilos principales en sitemap.css

El CSS ahora se encarga de la apariencia de nodos, etiquetas, enlaces, tooltip, chips, controles de zoom, panel de búsqueda y leyenda. Ya no fuerza colores ni tamaños de nodo que el JS controla, solo deja las transiciones.

```css
/* Nodos: el color y el radio vienen de main.js */
.node-circle {
    transition: fill 0.25s ease, stroke 0.25s ease, stroke-width 0.25s ease;
}

/* Etiqueta debajo del círculo usando hanging */
.node-label {
    fill: #e0e0e0;
    font-size: 10px;
    font-weight: 500;
    text-anchor: middle;
    dominant-baseline: hanging;
    pointer-events: none;
    user-select: none;
    text-shadow: 0 0 8px rgba(0, 0, 0, 0.95);
    transition: opacity 0.25s ease, fill 0.25s ease;
}

/* Chips de keywords dentro del tooltip */
.tooltip-keywords {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    margin: 8px 0 10px;
}

.tooltip-keywords .kw {
    font-size: 10px;
    font-weight: 500;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.07);
    border: 1px solid rgba(255, 255, 255, 0.08);
    color: #c0c0d0;
    white-space: nowrap;
}
```

El panel de búsqueda y filtros tiene estilos propios para el input, los chips de filtro y el contador de estadísticas.

```css
.graph-controls {
    position: fixed;
    top: 92px;
    left: 18px;
    z-index: 15;
    width: 240px;
    background: rgba(10, 10, 15, 0.78);
    backdrop-filter: blur(8px);
    border: 1px solid #2A2A35;
    border-radius: 10px;
    padding: 10px 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.filter-chip.active {
    background: #e0e0f0;
    color: #0A0A0F;
    border-color: #e0e0f0;
}
```

---

### Estructura y scripts en sitemap.html

Se añadió el panel de búsqueda y filtros, la leyenda de colores dentro de las instrucciones y el orden de scripts con `defer`. Lo importante es que `data.js` vaya antes de `main.js`.

```html
<!-- Panel de búsqueda y filtros -->
<aside class="graph-controls" aria-label="Búsqueda y filtros del grafo">
    <div class="search-box">
        <input
            type="search"
            id="graphSearch"
            placeholder="Buscar proyecto o keyword…"
            aria-label="Buscar proyecto o keyword"
            autocomplete="off"
            spellcheck="false"
        />
    </div>
    <div class="filter-chips" role="group" aria-label="Filtrar por tipo de nodo">
        <button type="button" class="filter-chip active" data-filter="all">Todos</button>
        <button type="button" class="filter-chip" data-filter="proyecto">Proyectos</button>
        <button type="button" class="filter-chip" data-filter="doc">Docs</button>
        <button type="button" class="filter-chip" data-filter="nota">Notas</button>
    </div>
    <div class="graph-stats" id="graphStats" aria-live="polite">Cargando grafo…</div>
</aside>
```

```html
<!-- Orden de scripts: data.js debe cargar antes que main.js -->
<script src="https://d3js.org/d3.v7.min.js" defer></script>
<script src="https://cdn.jsdelivr.net/particles.js/2.0.0/particles.min.js" defer></script>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js" defer></script>
<script src="./projects/03-google-clone/components/data.js" defer></script>
<script src="./assets/js/main.js" defer></script>
```

---

## Notas finales y mantenimiento

Para agregar un proyecto nuevo solo hay que sumarlo a `baseDatosProyectos` en `data.js` con sus `keywords`. El grafo lo detecta, le calcula grado, color y enlaces automáticamente según las reglas de `CONFIG`. Si el grafo se ve demasiado denso, se baja `CONFIG.maxLinksPorNodo` o se sube `CONFIG.genericaRatio`; si se ve muy vacío, se hace lo contrario. Si se cambia el nombre o la ruta de `data.js`, hay que actualizar el `<script>` en `sitemap.html`. Los estilos de nodos y enlaces no deben forzarse desde `sitemap.css` porque `main.js` los controla en tiempo real para el hover y los filtros.

> A medida de que se valla iterando en este proyecto, los resultados serán increibles.