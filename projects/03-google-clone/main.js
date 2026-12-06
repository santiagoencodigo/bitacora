const normalize = (text) => {
    if (!text) return "";
    return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
};

// Motor de Búsqueda Inteligente (Ahora incluye Aliases)
function buscarProyectos(queryText, limite = 15) {
    if (!queryText || queryText.trim() === "") return baseDatosProyectos.slice(0, limite);
    
    const query = normalize(queryText);
    const queryTokens = query.split(' ').filter(t => t.length > 0);
    
    return baseDatosProyectos.map(proyecto => {
        let puntaje = 0;
        const titleNorm = normalize(proyecto.title);
        
        // 1. Coincidencia Exacta
        if (titleNorm === query) puntaje += 300;
        else if (titleNorm.includes(query)) puntaje += 100;
        
        // 2. Coincidencia con Keywords
        if (proyecto.keywords.includes(query)) puntaje += 200;
        proyecto.keywords.forEach(kw => { if (kw.includes(query)) puntaje += 50; });
        
        // 3. Coincidencia con Alias
        if (proyecto.aliases) {
            if (proyecto.aliases.some(alias => normalize(alias) === query)) puntaje += 250;
            proyecto.aliases.forEach(alias => { if (normalize(alias).includes(query)) puntaje += 80; });
        }

        // 4. Coincidencia por Tokens (Palabras múltiples)
        queryTokens.forEach(token => {
            if (titleNorm.includes(token)) puntaje += 20;
            proyecto.keywords.forEach(kw => { if (kw.includes(token)) puntaje += 10; });
            if (proyecto.aliases) {
                proyecto.aliases.forEach(alias => { if (normalize(alias).includes(token)) puntaje += 15; });
            }
        });
        
        return { proyecto, puntaje };
    })
    .filter(item => item.puntaje > 0)
    .sort((a, b) => b.puntaje - a.puntaje)
    .map(item => item.proyecto)
    .slice(0, limite);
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

    // Modal
    const welcomeModalElement = document.getElementById('welcomeModal');
    if (welcomeModalElement) {
        const welcomeModal = new bootstrap.Modal(welcomeModalElement);
        welcomeModal.show();
        let timer = setTimeout(() => { welcomeModal.hide(); }, 5000);
        welcomeModalElement.addEventListener('hidden.bs.modal', () => { clearTimeout(timer); });
    }

    // Autocompletado con Imágenes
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
                    // Se usa match.image en lugar del icono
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