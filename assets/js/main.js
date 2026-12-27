// ================================================================
// CONFIGURACIÓN AJUSTABLE
// ================================================================
const CONFIG = {
    maxLinksPorNodo: 5,        // Máximo de conexiones por nodo (anti-ruido)
    genericaMin: 5,            // Una keyword es genérica si aparece en >= este número de nodos...
    genericaRatio: 0.10,       // ...o en >= este % del total de nodos
    jaccardGenericas: 0.35,    // Si solo comparten genéricas, exigir este Jaccard mínimo
    dragThreshold: 4           // Píxeles de movimiento para considerar drag y no click
};

// ================================================================
// 0. VALIDACIÓN DE DATOS (fuente única: data.js, sin fallback)
// ================================================================
if (
    typeof baseDatosProyectos === 'undefined' ||
    !Array.isArray(baseDatosProyectos) ||
    baseDatosProyectos.length === 0
) {
    console.error(
        '❌ No se encontró baseDatosProyectos. Asegúrate de cargar data.js antes de main.js en sitemap.html.'
    );
    const cont = document.getElementById('graph-container');
    if (cont) {
        cont.innerHTML =
            '<div style="padding:40px;color:#ccc;font-family:Inter,sans-serif">No se pudo cargar <code>data.js</code>. Revisa la consola.</div>';
    }
    throw new Error('baseDatosProyectos no disponible');
}

// ================================================================
// 1. UTILIDADES DE NORMALIZACIÓN
// ================================================================
function parseKeywords(raw) {
    const list = Array.isArray(raw) ? raw : [raw];
    const set = new Set();

    list.forEach(item => {
        String(item || '')
            .split(/[,\s#]+/)
            .forEach(part => {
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

function normalizarUrl(url) {
    if (!url) return null;
    const base = 'https://santiagoencodigo.github.io/bitacora/';
    if (typeof url === 'string' && url.startsWith(base)) {
        return './' + url.slice(base.length);
    }
    return url;
}

function esUrlDoc(url) {
    if (!url) return false;
    return (
        /\.md($|\?)/i.test(url) ||
        /github\.com\/[^/]+\/[^/]+\/(blob|tree)\//i.test(url)
    );
}

// ================================================================
// 2. MAPEO DE DATOS (Proyecto -> nodo D3)
// ================================================================
const projectData = baseDatosProyectos.map((p, index) => {
    const url = normalizarUrl(p.url || null);
    const urlEsDoc = esUrlDoc(p.url);

    const urlDoc = p.urlDoc
        ? normalizarUrl(p.urlDoc)
        : (urlEsDoc ? url : null);

    const urlProyecto = p.urlProyecto
        ? normalizarUrl(p.urlProyecto)
        : (urlEsDoc ? null : url);

    return {
        id: index + 1,
        nombre: p.title || p.nombre || `Proyecto ${index + 1}`,
        descripcion: p.description || p.descripcion || '',
        imagen: normalizarUrl(p.image || p.imagen) || './assets/img/icons/01-mi-yo-creado-por-paint.jpg',
        urlDoc,
        urlProyecto,
        keywords: parseKeywords(p.keywords),
        category: p.category || '',
        aliases: Array.isArray(p.aliases) ? p.aliases : [],
        tipo: urlProyecto ? 'proyecto' : (urlDoc ? 'doc' : 'nota')
    };
});

// ================================================================
// 3. GENERACIÓN INTELIGENTE DE ENLACES (anti-ruido)
// ================================================================
function generarEnlacesInteligentes(nodos) {
    const total = nodos.length;

    // Frecuencia de cada keyword
    const freq = new Map();
    nodos.forEach(n =>
        n.keywords.forEach(k => freq.set(k, (freq.get(k) || 0) + 1))
    );

    const umbralGenerica = Math.max(
        CONFIG.genericaMin,
        total * CONFIG.genericaRatio
    );
    const esGenerica = k => (freq.get(k) || 0) > umbralGenerica;

    const candidatos = [];

    for (let i = 0; i < nodos.length; i++) {
        for (let j = i + 1; j < nodos.length; j++) {
            const a = nodos[i];
            const b = nodos[j];

            const setB = new Set(b.keywords);
            const shared = a.keywords.filter(k => setB.has(k));
            if (shared.length === 0) continue;

            const especificas = shared.filter(k => !esGenerica(k));
            const genericas = shared.filter(k => esGenerica(k));

            const union = new Set([...a.keywords, ...b.keywords]).size;
            const jaccard = union ? shared.length / union : 0;

            const valido =
                especificas.length >= 1 ||
                (genericas.length >= 2 && jaccard >= CONFIG.jaccardGenericas);

            if (!valido) continue;

            // Peso tipo IDF: keywords raras pesan más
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

    // Ordenar de mayor a menor peso y limitar conexiones por nodo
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

const links = generarEnlacesInteligentes(projectData);
const nodes = projectData.map(d => ({ ...d }));

// ================================================================
// 4. GRADO, RADIO Y PALETA DE COLORES
// ================================================================
const degreeMap = new Map();
links.forEach(l => {
    degreeMap.set(l.source, (degreeMap.get(l.source) || 0) + 1);
    degreeMap.set(l.target, (degreeMap.get(l.target) || 0) + 1);
});

nodes.forEach(n => {
    n.degree = degreeMap.get(n.id) || 0;
});

const maxDegree = Math.max(1, ...nodes.map(n => n.degree));

function nodeRadius(d) {
    const ratio = Math.sqrt((d.degree || 0) / maxDegree);
    return 9 + ratio * 13; // 9px .. 22px
}

const PALETA = {
    proyecto: { fill: '#102A43', stroke: '#38BDF8' },
    doc:      { fill: '#0F2E24', stroke: '#34D399' },
    nota:     { fill: '#231A36', stroke: '#A78BFA' }
};

function paletaNodo(d) {
    return PALETA[d.tipo] || PALETA.nota;
}

// ================================================================
// 5. CONFIGURACIÓN DEL GRAFO
// ================================================================
const container = document.getElementById('graph-container');
let viewW = container.clientWidth || window.innerWidth;
let viewH = container.clientHeight || (window.innerHeight - 126);

const svg = d3.select('#graph-container')
    .append('svg')
    .attr('viewBox', `0 0 ${viewW} ${viewH}`)
    .style('background', 'transparent');

const g = svg.append('g');

const zoom = d3.zoom()
    .scaleExtent([0.35, 2.5])
    .on('zoom', (event) => {
        g.attr('transform', event.transform);
    });

svg.call(zoom);

// ================================================================
// 6. ESTILOS MÍNIMOS INYECTADOS (chips, zoom, transiciones)
// ================================================================
function injectBaseStyles() {
    if (document.getElementById('sitemap-extra-styles')) return;

    const style = document.createElement('style');
    style.id = 'sitemap-extra-styles';
    style.textContent = `
        .tooltip-keywords {
            display: flex;
            flex-wrap: wrap;
            gap: 4px;
            margin: 8px 0;
        }
        .tooltip-keywords .kw {
            font-size: 10px;
            padding: 2px 6px;
            border-radius: 999px;
            background: rgba(255,255,255,0.08);
            color: #c0c0d0;
            white-space: nowrap;
        }
        .tooltip-keywords .kw-more {
            font-size: 10px;
            color: #8a8a9a;
            padding: 2px 4px;
        }
        .zoom-controls {
            position: absolute;
            right: 20px;
            top: 20px;
            z-index: 15;
            display: flex;
            flex-direction: column;
            gap: 6px;
        }
        .zoom-controls button {
            width: 36px;
            height: 36px;
            border-radius: 8px;
            border: 1px solid #3A3A4A;
            background: rgba(16, 16, 24, 0.85);
            color: #c0c0d0;
            font-size: 16px;
            line-height: 1;
            cursor: pointer;
            backdrop-filter: blur(6px);
            -webkit-backdrop-filter: blur(6px);
            transition: background 0.2s, color 0.2s, border-color 0.2s;
        }
        .zoom-controls button:hover {
            background: #7A7A8A;
            color: #0A0A0F;
            border-color: #7A7A8A;
        }
        .node-group {
            transition: opacity 0.25s ease, filter 0.2s ease;
        }
        @media (max-width: 600px) {
            .zoom-controls {
                right: 10px;
                top: 10px;
            }
            .zoom-controls button {
                width: 32px;
                height: 32px;
                font-size: 14px;
            }
        }
    `;
    document.head.appendChild(style);
}
injectBaseStyles();

// ================================================================
// 7. SIMULACIÓN DE FUERZAS
// ================================================================
const simulation = d3.forceSimulation(nodes)
    .force(
        'link',
        d3.forceLink(links)
            .id(d => d.id)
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

// ================================================================
// 8. DIBUJAR ENLACES
// ================================================================
const linkElements = g.append('g')
    .attr('class', 'links-layer')
    .selectAll('line')
    .data(links)
    .enter()
    .append('line')
    .attr('class', 'link');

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
applyBaseLinkStyles();

// ================================================================
// 9. DIBUJAR NODOS
// ================================================================
const nodeGroups = g.append('g')
    .attr('class', 'nodes-layer')
    .selectAll('g')
    .data(nodes)
    .enter()
    .append('g')
    .attr('class', 'node-group')
    .call(
        d3.drag()
            .on('start', dragstarted)
            .on('drag', dragged)
            .on('end', dragended)
    );

nodeGroups.append('circle')
    .attr('class', 'node-circle')
    .attr('r', d => nodeRadius(d))
    .style('fill', d => paletaNodo(d).fill)
    .style('stroke', d => paletaNodo(d).stroke)
    .style('stroke-width', '1.5');

nodeGroups.append('text')
    .attr('class', 'node-label')
    .attr('dy', d => nodeRadius(d) + 10)
    .text(d => (d.nombre.length > 26 ? d.nombre.slice(0, 24) + '…' : d.nombre));

function applyBaseNodeStyles() {
    nodeGroups.style('opacity', 1);
    nodeGroups.select('circle')
        .style('fill', d => paletaNodo(d).fill)
        .style('stroke', d => paletaNodo(d).stroke)
        .style('stroke-width', '1.5');
}
applyBaseNodeStyles();

// ================================================================
// 10. TOOLTIP
// ================================================================
const tooltip = document.getElementById('tooltip');

function positionTooltip(event) {
    const [x, y] = d3.pointer(event, container);

    let left = x + 16;
    let top = y - 10;

    const tw = tooltip.offsetWidth || 260;
    const th = tooltip.offsetHeight || 180;

    if (window.innerWidth < 600) {
        left = (window.innerWidth - tw) / 2;
        top = Math.min(Math.max(y - th / 2, 80), window.innerHeight - th - 60);
    } else {
        if (left + tw > window.innerWidth - 20) left = x - tw - 16;
        if (top + th > window.innerHeight - 50) top = window.innerHeight - th - 60;
        if (top < 76) top = 76 + 10;
    }

    tooltip.style.left = left + 'px';
    tooltip.style.top = top + 'px';
}

function showTooltip(event, d) {
    const hasProject = !!(d.urlProyecto && d.urlProyecto !== '');
    const hasDoc = !!(d.urlDoc && d.urlDoc !== '');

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
            ${hasDoc ? `<a href="${d.urlDoc}" target="_blank" rel="noopener">📄 Documentación</a>` : ''}
            ${hasProject ? `<a href="${d.urlProyecto}" target="_blank" rel="noopener">🚀 Proyecto</a>` : ''}
            ${!hasProject && !hasDoc ? '<span class="disabled">Sin enlaces</span>' : ''}
        </div>
    `;

    tooltip.classList.add('visible');
    positionTooltip(event);
}

function hideTooltip() {
    tooltip.classList.remove('visible');
}

// ================================================================
// 11. HELPERS DE VECINOS / ENDPOINTS
// ================================================================
function endpointId(v) {
    return (v && typeof v === 'object') ? v.id : v;
}

function getNeighbors(id) {
    const set = new Set();
    links.forEach(l => {
        const s = endpointId(l.source);
        const t = endpointId(l.target);
        if (s === id) set.add(t);
        if (t === id) set.add(s);
    });
    return set;
}

// ================================================================
// 12. INTERACCIÓN: HOVER TIPO OBSIDIAN
// ================================================================
let hideTimer = null;

function restoreBaseState() {
    applyBaseNodeStyles();
    applyBaseLinkStyles();
    hideTooltip();
}

function scheduleRestore() {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => restoreBaseState(), 160);
}

function cancelRestore() {
    clearTimeout(hideTimer);
}

tooltip.addEventListener('mouseenter', cancelRestore);
tooltip.addEventListener('mouseleave', scheduleRestore);

nodeGroups
    .on('mouseenter', function (event, d) {
        cancelRestore();

        const neighbors = getNeighbors(d.id);

        // Atenuar nodos no vecinos
        nodeGroups.style('opacity', nd => {
            if (nd.id === d.id || neighbors.has(nd.id)) return 1;
            return 0.12;
        });

        // Colores de foco
        nodeGroups.select('circle')
            .style('fill', nd => {
                if (nd.id === d.id) return '#2A2A35';
                return paletaNodo(nd).fill;
            })
            .style('stroke', nd => {
                if (nd.id === d.id) return '#ffffff';
                if (neighbors.has(nd.id)) return '#c0c0d0';
                return paletaNodo(nd).stroke;
            });

        // Enlaces: resaltar conectados, atenuar el resto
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
    .on('mousemove', function (event) {
        positionTooltip(event);
    })
    .on('mouseleave', function () {
        scheduleRestore();
    })
    .on('click', function (event, d) {
        if (dragMoved) {
            dragMoved = false;
            return;
        }
        if (d.urlProyecto) {
            window.open(d.urlProyecto, '_blank', 'noopener');
        } else if (d.urlDoc) {
            window.open(d.urlDoc, '_blank', 'noopener');
        }
    });

// ================================================================
// 13. TICK DE LA SIMULACIÓN
// ================================================================
simulation.on('tick', () => {
    linkElements
        .attr('x1', d => d.source.x)
        .attr('y1', d => d.source.y)
        .attr('x2', d => d.target.x)
        .attr('y2', d => d.target.y);

    nodeGroups
        .attr('transform', d => `translate(${d.x},${d.y})`);
});

// ================================================================
// 14. DRAG vs CLICK
// ================================================================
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
        if (dist > CONFIG.dragThreshold) dragMoved = true;
    }
    d.fx = event.x;
    d.fy = event.y;
}

function dragended(event, d) {
    if (!event.active) simulation.alphaTarget(0);
    d.fx = null;
    d.fy = null;
    dragStartPoint = null;

    // Deja pasar el click inmediato si lo hay; luego resetea
    setTimeout(() => {
        dragMoved = false;
    }, 0);
}

// ================================================================
// 15. CONTROLES DE ZOOM + FIT TO CONTENT
// ================================================================
function fitView(duration = 700) {
    if (!nodes.length) return;

    const padding = 80;

    const xs = nodes.map(d => d.x).filter(Number.isFinite);
    const ys = nodes.map(d => d.y).filter(Number.isFinite);
    if (!xs.length || !ys.length) return;

    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);

    const graphW = Math.max(1, maxX - minX);
    const graphH = Math.max(1, maxY - minY);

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

function createZoomControls() {
    if (container.querySelector('.zoom-controls')) return;

    const wrap = document.createElement('div');
    wrap.className = 'zoom-controls';
    wrap.innerHTML = `
        <button type="button" data-zoom="in" title="Acercar" aria-label="Acercar">+</button>
        <button type="button" data-zoom="out" title="Alejar" aria-label="Alejar">−</button>
        <button type="button" data-zoom="fit" title="Ajustar a contenido" aria-label="Ajustar a contenido">⤢</button>
    `;
    container.appendChild(wrap);

    wrap.addEventListener('click', event => {
        const btn = event.target.closest('button');
        if (!btn) return;

        const action = btn.dataset.zoom;
        if (action === 'in') {
            svg.transition().duration(220).call(zoom.scaleBy, 1.3);
        } else if (action === 'out') {
            svg.transition().duration(220).call(zoom.scaleBy, 1 / 1.3);
        } else if (action === 'fit') {
            fitView();
        }
    });
}
createZoomControls();

document.getElementById('resetViewBtn').addEventListener('click', () => {
    fitView(750);
});

// ================================================================
// 16. RESIZE
// ================================================================
window.addEventListener('resize', () => {
    viewW = container.clientWidth || window.innerWidth;
    viewH = container.clientHeight || (window.innerHeight - 126);

    svg.attr('viewBox', `0 0 ${viewW} ${viewH}`);

    simulation.force('center', d3.forceCenter(viewW / 2, viewH / 2));
    simulation.force('x', d3.forceX(viewW / 2).strength(0.05));
    simulation.force('y', d3.forceY(viewH / 2).strength(0.05));
    simulation.alpha(0.3).restart();
});

// ================================================================
// 17. PARTICLES.JS (fondo)
// ================================================================
particlesJS("particles-js", {
    "particles": {
        "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
        "color": { "value": ["#a0a0a0", "#ffffff", "#d0d0d0"] },
        "shape": { "type": "circle", "stroke": { "width": 0, "color": "#000000" } },
        "opacity": { "value": 0.5, "random": false, "anim": { "enable": false } },
        "size": { "value": 3, "random": true, "anim": { "enable": false } },
        "line_linked": {
            "enable": true,
            "distance": 150,
            "color": "#a0a0a0",
            "opacity": 0.4,
            "width": 1
        },
        "move": {
            "enable": true,
            "speed": 2,
            "direction": "none",
            "random": false,
            "straight": false,
            "out_mode": "out",
            "bounce": false,
            "attract": { "enable": false }
        }
    },
    "interactivity": {
        "detect_on": "canvas",
        "events": {
            "onhover": { "enable": true, "mode": "repulse" },
            "onclick": { "enable": true, "mode": "push" },
            "resize": true
        },
        "modes": {
            "repulse": { "distance": 100, "duration": 0.4 },
            "push": { "particles_nb": 4 }
        }
    },
    "retina_detect": true
});


// ================================================================
// 18. BÚSQUEDA Y FILTROS (panel superior izquierdo)
// ================================================================
function normalizeText(str) {
    return String(str || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
}

const searchInput = document.getElementById('graphSearch');
const filterChips = document.querySelectorAll('.filter-chip');
const graphStats = document.getElementById('graphStats');

let currentFilter = 'all';
let currentQuery = '';

function updateGraphStats(visibleCount) {
    if (!graphStats) return;
    graphStats.textContent = `${visibleCount} / ${nodes.length} nodos · ${links.length} conexiones`;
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

    nodeGroups.select('circle')
        .style('stroke', d => {
            if (!filtrando) return paletaNodo(d).stroke;
            if (visiblesIds.has(d.id)) return '#ffffff';
            return paletaNodo(d).stroke;
        });

    linkElements
        .style('stroke-opacity', l => {
            const s = endpointId(l.source);
            const t = endpointId(l.target);
            if (!filtrando) return baseLinkOpacity(l);
            if (visiblesIds.has(s) && visiblesIds.has(t)) return 0.65;
            return 0.02;
        })
        .style('stroke', l => {
            if (!filtrando) return '#4A4A5A';
            const s = endpointId(l.source);
            const t = endpointId(l.target);
            return (visiblesIds.has(s) && visiblesIds.has(t)) ? '#c0c0d0' : '#4A4A5A';
        });

    updateGraphStats(visibles.length);
}

if (searchInput) {
    let debounceId = null;
    searchInput.addEventListener('input', () => {
        clearTimeout(debounceId);
        debounceId = setTimeout(() => {
            currentQuery = searchInput.value.trim();
            aplicarFiltro();
        }, 120);
    });
}

filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
        filterChips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        currentFilter = chip.dataset.filter || 'all';
        aplicarFiltro();
    });
});

// Estado inicial
updateGraphStats(nodes.length);

// Si estás aquí, quiere decir que estás leyendo el código. ¿Interesante no?