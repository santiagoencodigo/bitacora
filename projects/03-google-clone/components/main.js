const normalize = (text) => {
    if (!text) return "";
    return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
};

function buscarProyectos(queryText, limite = 15) {
    if (!queryText || queryText.trim() === "") return baseDatosProyectos.slice(0, limite);
    const query = normalize(queryText);
    const queryTokens = query.split(' ').filter(t => t.length > 0);
    
    return baseDatosProyectos.map(proyecto => {
        let puntaje = 0;
        const titleNorm = normalize(proyecto.title);
        if (titleNorm === query) puntaje += 300;
        else if (titleNorm.includes(query)) puntaje += 100;
        if (proyecto.keywords.includes(query)) puntaje += 200;
        proyecto.keywords.forEach(kw => { if (kw.includes(query)) puntaje += 50; });
        if (proyecto.aliases) {
            if (proyecto.aliases.some(alias => normalize(alias) === query)) puntaje += 250;
            proyecto.aliases.forEach(alias => { if (normalize(alias).includes(query)) puntaje += 80; });
        }
        queryTokens.forEach(token => {
            if (titleNorm.includes(token)) puntaje += 20;
            proyecto.keywords.forEach(kw => { if (kw.includes(token)) puntaje += 10; });
            if (proyecto.aliases) proyecto.aliases.forEach(alias => { if (normalize(alias).includes(token)) puntaje += 15; });
        });
        return { proyecto, puntaje };
    })
    .filter(item => item.puntaje > 0)
    .sort((a, b) => b.puntaje - a.puntaje)
    .map(item => item.proyecto)
    .slice(0, limite);
}

// --- INICIALIZACIÓN DE PARTÍCULAS (Opción 2) ---
function buildParticleOptions(theme) {
    const dark = theme === "dark";
    const tone = dark ? "#ffffff" : "#374151";
    return {
        fullScreen: { enable: false },
        background: { color: "transparent" },
        fpsLimit: 60,
        detectRetina: true,
        interactivity: { events: { resize: { enable: true } } },
        particles: {
            number: { value: window.innerWidth < 768 ? 45 : 90, density: { enable: true } },
            color: { value: tone },
            shape: { type: "circle" },
            shadow: { enable: true, color: tone, blur: 14, offset: { x: 0, y: 0 } },
            opacity: { value: { min: 0.15, max: 0.9 }, animation: { enable: true, speed: 0.5, sync: false } },
            size: { value: { min: 2, max: 7 }, animation: { enable: true, speed: 1.5, sync: false } },
            links: { enable: false },
            move: { enable: true, speed: 0.5, direction: "none", random: true, straight: false, outModes: { default: "out" } },
        },
    };
}

let particlesContainer = null;
async function initParticles() {
    if (typeof tsParticles === 'undefined') return; // Si no se cargó el script
    try {
        await loadFull(tsParticles);
        if (particlesContainer) particlesContainer.destroy();
        const theme = document.documentElement.getAttribute("data-bs-theme") === "dark" ? "dark" : "light";
        particlesContainer = await tsParticles.load({ id: "particles-js", options: buildParticleOptions(theme) });
    } catch (e) { console.error("tsParticles:", e); }
}

document.addEventListener("DOMContentLoaded", () => {
    // Tema
    const themeSwitch = document.getElementById('themeSwitch');
    const htmlElement = document.documentElement;
    if (localStorage.getItem('theme') === 'dark') {
        htmlElement.setAttribute('data-bs-theme', 'dark');
        if(themeSwitch) themeSwitch.checked = true;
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

    // Iniciar Partículas
    initParticles();
    new MutationObserver(initParticles).observe(htmlElement, { attributes: true, attributeFilter: ["data-bs-theme"] });

    // Modal
    const welcomeModalElement = document.getElementById('welcomeModal');
    if (welcomeModalElement) {
        const welcomeModal = new bootstrap.Modal(welcomeModalElement);
        welcomeModal.show();
        let timer = setTimeout(() => { welcomeModal.hide(); }, 5000);
        welcomeModalElement.addEventListener('hidden.bs.modal', () => { clearTimeout(timer); });
    }

    // Autocompletado
    const searchInput = document.getElementById('search-input');
    const autocompleteList = document.getElementById('autocomplete-list');

    if (searchInput && autocompleteList) {
        searchInput.addEventListener('input', function() {
            const val = this.value;
            autocompleteList.innerHTML = '';
            if (!val) { autocompleteList.style.display = 'none'; return; }

            const matches = buscarProyectos(val, 6);
            if (matches.length > 0) {
                autocompleteList.style.display = 'block';
                matches.forEach(match => {
                    const li = document.createElement('li');
                    li.innerHTML = `
                        <a href="${match.url}" target="_blank">
                            <img src="${match.image}" alt="${match.title}" class="autocomplete-thumbnail">
                            <span class="suggestion-text">${match.title}</span>
                        </a>
                    `;
                    autocompleteList.appendChild(li);
                });
            } else {
                autocompleteList.style.display = 'none';
            }
        });

        document.addEventListener('click', function(e) {
            if (e.target !== searchInput && e.target !== autocompleteList && !autocompleteList.contains(e.target)) {
                autocompleteList.style.display = 'none';
            }
        });
    }

    // Botón Suerte
    const luckyBtn = document.getElementById('lucky-btn');
    if (luckyBtn) {
        luckyBtn.addEventListener('click', () => {
            const randomIndex = Math.floor(Math.random() * baseDatosProyectos.length);
            window.open(baseDatosProyectos[randomIndex].url, '_blank');
        });
    }
});

// --- DEFINICIÓN DE VARIABLES DE DOODLES ---
const DOODLE_LIGHT = "https://www.google.com/logos/doodles/2026/the-art-of-hip-hop-beat-making-6753651837111032.2-2xa.gif";
const DOODLE_DARK = "https://www.google.com/logos/doodles/2021/muhammad-al-fayturis-85th-birthday-6753651837109143-2x.png";

// --- FUNCIÓN PARA ACTUALIZAR EL DOODLE ---
function updateDoodleImage() {
    const doodleImg = document.getElementById('theme-doodle');
    if (!doodleImg) return;

    const currentTheme = document.documentElement.getAttribute('data-bs-theme');
    
    if (currentTheme === 'dark') {
        doodleImg.src = DOODLE_DARK;
    } else {
        doodleImg.src = DOODLE_LIGHT;
    }
}

// --- INICIALIZACIÓN ---

// 1. Ejecutamos la función al cargar la página para asegurar que se vea el correcto
updateDoodleImage();

// 2. Observamos los cambios en el atributo data-bs-theme
new MutationObserver(() => {
    updateDoodleImage(); // Actualiza la imagen
    initParticles();     // Vuelve a inicializar las partículas (tu lógica actual)
}).observe(document.documentElement, { attributes: true, attributeFilter: ['data-bs-theme'] });