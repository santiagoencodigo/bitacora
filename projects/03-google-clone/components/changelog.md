# Changelog


---




**Fecha:** 11 de diciembre de 2026

**Commit:** `3.1.3-4 - feat: ./projects/03-google-clone/components/ update data.js with 2 & 3 trimestre(adso)`

Se actualizó `data.js`, la base de datos del buscador del proyecto **Google Clone**, en tres frentes: se corrigieron las imágenes del **trimestre 2**, se reconstruyó por completo el **trimestre 3** con la nueva estructura de carpetas del portafolio ADSO, y se reorganizó el archivo con separadores y espacios para ubicar y ampliar cada sección con facilidad.







---





**Fecha:** 24 de diciembre de 2026

**Commit:** `3.1.3-5 - feat: ./projects/03-google-clone/components/ update data.js with 1 trimestre(adso) & world-skills`

Se actualizó data.js, la base de datos del buscador del proyecto Google Clone, ampliando el trimestre 1 de 10 a 30 entradas: se enriquecieron los 8 módulos de documentación con los temas reales del README y de las cards del index.html, y se incorporaron los 20 ejercicios de WorldSkills como entradas propias, cada una con su página, imagen, keywords y descripción. El archivo pasó de 61 a 81 entradas.



---



**Fecha:** 24 de diciembre de 2026

**Commit:** `3.1.3-6 - feat: ./projects/03-google-clone/components/ update data.js with 2 trimestre(adso)`

Se actualizó `data.js`, la base de datos del buscador del proyecto **Google Clone**, enriqueciendo las 15 entradas del **trimestre 2** con los temas reales del README y de las cards del `index.html`: keywords y descripciones más precisas, nuevos alias (`PSeInt`, `OCL`, `DFD`, `XP`, entre otros), *Recursos de Verificación* renombrado a *Recursos Complementarios* y Pseudocódigo y Algoritmia movidos a `ADSO - Desarrollo`. El archivo se mantiene en 81 entradas.



---




**Fecha:** 24 de diciembre de 2026

**Commit:** `3.1.3-7 - feat: ./projects/03-google-clone/components/ update data.js with 3 trimestre(adso)`

Se actualizó `data.js`, la base de datos del buscador del proyecto **Google Clone**, enriqueciendo las entradas del **trimestre 3** con los temas reales del README y de las cards del `index.html`: keywords y descripciones más precisas, nuevos alias (`APA`, `MER`, `SGBD`, `POO`), títulos alineados con el índice y una entrada nueva, *Calculadora de Afiliados*. El archivo pasó de 81 a 82 entradas.




---



**Fecha:** 25 de diciembre de 2026

**Commit:** `3.1.3-8 - feat: ./projects/03-google-clone/components/ update data.js with bitacora`

Se actualizó `data.js`, la base de datos del buscador del proyecto **Google Clone**, ampliando la **Bitácora** de 8 a 17 entradas, una por cada módulo del README: se añadieron el mapa neuronal, los módulos de solo documentación (Internet, Computadores, Ingeniería de Software, Terminal y Git/GitHub), Fundamentos de CSS, Mobile First y Fundamentos de JavaScript. Se corrigió la descripción de *Okini* (cafetería japonesa, no tienda en línea), se afinaron keywords y descripciones, y se agregaron alias (`Bash`, `Git`, `GitHub`, `PPT`, `JS`, entre otros). El archivo pasó de 82 a 91 entradas.



---



**Fecha:** 25 de diciembre de 2026

**Commit:** `3.1.3-9 - docs: ./projects/03-google-clone/components/ add switches.html & 02-changelog.md (theme switch lab)`

Se creó `switches.html`, en /docs un laboratorio autónomo con 9 variantes de interruptor para el cambio de tema del proyecto **Google Clone**, todas sincronizadas entre sí y con soporte de accesibilidad (`role="switch"`, `aria-label`). Se documentó en `02-changelog.md` el análisis de la implementación actual (`.form-check.form-switch` de Bootstrap) y las oportunidades de mejora, además de la guía para integrar la variante elegida en `index.html`, `imagenes.html` y `results.html` sin romper la lógica existente de `data-bs-theme` y `localStorage`.



---


**Fecha:** 26 de diciembre de 2026

**Commit:** `3.1.3-10 - feat: ./projects/03-google-clone/components/ integrate switch option 3 (track icons) in main.css, index.html, imagenes.html & results.html`

Se integró la variante 3 del laboratorio `switches.html` (iconos de sol y luna dentro de la pista con perilla deslizante) en el proyecto **Google Clone**. Se añadió el bloque CSS correspondiente en `main.css` y se reemplazó el `.form-check.form-switch` de Bootstrap en `index.html`, `imagenes.html` y `results.html` por la estructura `<label class="sw sw-track-icons">`, conservando `id="themeSwitch"` y sumando atributos de accesibilidad (`role="switch"`, `aria-label="Cambiar tema"`). La lógica de JavaScript (`data-bs-theme`, evento `change`, `localStorage` y `MutationObserver`) quedó intacta y funcional en los tres archivos.