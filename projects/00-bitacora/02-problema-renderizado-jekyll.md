# 02-problema-renderizado-jekyll.md

## Changelog

- **3.1.0-2 - docs: ./projects/ create 00-bitacora/ & 02-problema-renderizado-jekyll.md % .nojekyll**

---

Durante la creación de la bitácora técnica y tras subir el archivo `01-automatizacion-readme-github-actions.md`, se detectó que el despliegue automático del sitio alojado en **https://santiagoencodigo.github.io/bitacora/** dejó de actualizarse. Al revisar el historial de despliegues en GitHub Actions, el proceso de construcción falló. El problema surgió específicamente al incluir bloques de código (Python y YAML) dentro de un archivo Markdown, los cuales contenían llaves dobles (`{{ ... }}`). Esto provocó un conflicto directo con el motor de plantillas que GitHub Pages utiliza por defecto (Jekyll), deteniendo por completo la publicación de la página.

---

## Tabla de contenido

- [1. El error de GitHub Pages (Detalle técnico)](#1-el-error-de-github-pages-detalle-técnico)
- [2. Contexto: ¿Qué es GitHub Pages, Jekyll y su historia?](#2-contexto-qué-es-github-pages-jekyll-y-su-historia)
- [3. Solución 1: El uso de `{% raw %}` y el proceso de compilación](#3-solución-1-el-uso-de-raw-y-el-proceso-de-compilación)
- [4. Solución 2: El archivo `.nojekyll`](#4-solución-2-el-archivo-nojekyll)
- [5. Cuadro comparativo de soluciones](#5-cuadro-comparativo-de-soluciones)
- [6. Justificación de la elección: `.nojekyll` sobre `{% raw %}`](#6-justificación-de-la-elección-nojekyll-sobre-raw)
- [7. Anexo: El error de nombre de archivo en Visual Studio Code](#7-anexo-el-error-de-nombre-de-archivo-en-visual-studio-code)

---

## 1. El error de GitHub Pages (Detalle técnico)

Al revisar el flujo de trabajo (*workflow*) de GitHub Actions que se encarga de construir y desplegar el sitio, se encontró con el siguiente mensaje de error en la consola:

```text
Error: Logging at level: debug GitHub Pages: github-pages v232 GitHub Pages: jekyll v3.10.0 
...
Liquid Exception: Liquid syntax error (line 233): Variable '{{ user.login: "{USERNAME}"' was not properly terminated with regexp: /\}\}/ in projects/00-bitacora/01-automatizacion-readme-github-actions.md
```

**Explicación detallada:**
El error indica explícitamente que hay un problema de sintaxis en la **línea 233** del archivo `01-automatizacion-readme-github-actions.md`. El motor **Liquid** (utilizado por Jekyll) se encontró con las llaves dobles `{{` y asumió que se trataba de una variable de plantilla. Al intentar procesarla, no encontró el cierre correcto o la sintaxis esperada (regex `/\}\}/`), lo que provocó que el proceso de compilación se abortara. El código de Python (`user(login: "{USERNAME}") {{`) fue interpretado erróneamente como código de plantilla.

---

## 2. Contexto: ¿Qué es GitHub Pages, Jekyll y su historia?

*   **GitHub Pages:** Es un servicio de alojamiento web estático integrado directamente en GitHub. Permite publicar sitios web directamente desde un repositorio. Es ideal para portafolios, documentación y blogs, ya que es gratuito y no requiere configurar servidores ni bases de datos.
*   **Jekyll:** Es un generador de sitios estáticos escrito en Ruby. Su función principal es tomar archivos de texto plano (como Markdown) y transformarlos en un sitio web HTML completo, aplicando plantillas y estilos.
*   **Historia:** Hace más de una década, uno de los cofundadores de GitHub (Tom Preston-Werner) creó Jekyll para facilitar la creación de blogs sin necesidad de bases de datos. GitHub lo adoptó como el motor por defecto para GitHub Pages. Al activar Pages en un repositorio, GitHub asume automáticamente que usarás Jekyll para "compilar" tus archivos Markdown en páginas HTML.

---

## 3. Solución 1: El uso de `{% raw %}` y el proceso de compilación

La primera solución consiste en envolver los bloques de código problemáticos con las etiquetas `{% raw %}` y `{% endraw %}`.

**¿Qué hacen?**
Le indican al motor Liquid que ignore absolutamente todo el texto que se encuentre entre estas dos etiquetas, tratándolo como texto plano y no como código de plantilla.

**¿Por qué funcionan y qué evitan?**
Evitan que Liquid intente procesar las llaves dobles `{{` de lenguajes como Python, JavaScript o YAML. Al ignorarlas, Jekyll pasa el contenido intacto al siguiente paso.

**El problema de la compilación de Jekyll:**
Jekyll tiene un orden de ejecución muy específico:
1.  Primero, procesa el motor de plantillas **Liquid** (aquí es donde ocurre el error).
2.  Segundo, procesa el **Markdown** (donde convierte las comillas invertidas ` ``` ` en bloques de código HTML).

Debido a que Liquid se ejecuta *antes* que el procesador de Markdown, **Jekyll no sabe que las llaves `{{` están dentro de un bloque de código**. Simplemente las ve y explota. Envolver todo con `{% raw %}` soluciona esto, pero requiere modificar manualmente cada archivo Markdown que contenga código.

---

## 4. Solución 2: El archivo `.nojekyll`

La segunda solución es crear un archivo vacío llamado exactamente `.nojekyll` en la raíz del repositorio.

**¿Qué hace?**
Le dice a GitHub Pages que desactive por completo el motor de Jekyll. En lugar de compilar los archivos, GitHub simplemente los sirve "tal cual" están en el repositorio.

**¿Por qué funciona?**
Porque al no haber Jekyll, no hay motor Liquid. Por lo tanto, no hay nadie que intente interpretar las llaves `{{` de tu código. 

**¿Por qué fue hecho así?**
GitHub diseñó esta opción para que los usuarios pudieran usar otros generadores de sitios estáticos (como Hugo, Next.js, VuePress) o simplemente subir sitios HTML/CSS/JS puros sin que Jekyll interfiera. Es un "interruptor de apagado" de emergencia.

---

## 5. Cuadro comparativo de soluciones

| Característica | `{% raw %}` (Mantener Jekyll) | `.nojekyll` (Desactivar Jekyll) |
| :--- | :--- | :--- |
| **Renderizado de Markdown** | **Sí.** Los archivos `.md` se convierten en páginas HTML bonitas. | **No.** Los archivos `.md` se muestran como texto plano en el navegador. |
| **Manejo de código con `{{`** | Requiere envolver manualmente el código en cada archivo. | No requiere hacer nada. El código se muestra tal cual. |
| **Mantenimiento** | Alto. Hay que recordar poner `{% raw %}` en cada apunte nuevo. | Nulo. Se configura una vez y se olvida. |
| **Soporte para HTML/CSS/JS** | Sí, pero Jekyll puede ignorar carpetas con guion bajo (`_`). | Total. Sirve cualquier archivo estático sin restricciones. |

---

## 6. Justificación de la elección: `.nojekyll` sobre `{% raw %}`

Tras analizar ambas soluciones, **se decidió implementar el archivo `.nojekyll`** en la raíz del repositorio. La razón principal radica en el propósito mismo de este espacio de trabajo.

Este repositorio no está concebido como un blog personal ni como un sitio de documentación generado automáticamente, sino como un **portafolio y entorno de despliegue para proyectos web estáticos**. El objetivo real es que los navegadores puedan ejecutar correctamente el código **HTML, CSS y JavaScript** que se sube a las diferentes carpetas.

Los archivos Markdown (`.md`), como esta misma bitácora, funcionan únicamente como apuntes técnicos y documentación. El código en Python, YAML o GraphQL que contienen estos archivos es texto ilustrativo; **no se ejecuta en el navegador ni forma parte de la lógica del sitio web**.

Por lo tanto:
1.  **No necesitamos que Jekyll compile Markdown a HTML.** No hay ninguna necesidad de que esta bitácora se vea como una página web con plantillas. De hecho, al entrar al repositorio de GitHub, los archivos Markdown se siguen renderizando visualmente bien gracias a la interfaz nativa de GitHub.
2.  **Añadir `{% raw %}` a cada bloque de código es ineficiente.** Nos obligaría a modificar manualmente cada apunte futuro, aumentando el flujo de trabajo y el margen de error.
3.  **El despliegue de HTML/CSS/JS es prioritario.** Al usar `.nojekyll`, nos aseguramos de que GitHub Pages sirva los archivos web estáticos sin que Jekyll interfiera, altere rutas o bloquee el despliegue general por un conflicto de sintaxis en un archivo de texto que ni siquiera es parte de la web funcional.

En resumen, `.nojekyll` soluciona el problema de raíz, permite que los proyectos web reales funcionen sin restricciones y nos da la libertad de escribir apuntes técnicos en Markdown con el código que sea, sin miedo a romper el despliegue.

---

7. Anexo: El error de nombre de archivo en Visual Studio Code y la flexibilidad de .nojekyll
Al intentar crear el archivo originalmente, se propuso el nombre 02-problema-renderizado-jekyll-github-pages.md. Sin embargo, Visual Studio Code arrojó el siguiente error:

The name 02-problema-renderizado-jekyll-github-pages.md is not valid as a file or folder name. Please choose a different name.

¿Por qué ocurre esto?
Este error no está relacionado con GitHub ni con Jekyll, sino con las restricciones del sistema de archivos de Windows. La causa principal es el límite histórico de 260 caracteres para la ruta completa (unidad, carpetas y archivo). Al estar el proyecto en una ruta anidada, el nombre largo superó este límite. Por ello, se optó por acortarlo a 02-problema-renderizado-jekyll.md, conservando la información esencial y garantizando la compatibilidad con el sistema.

El "precio" de usar .nojekyll y su flexibilidad futura:
Es importante entender que, aunque .nojekyll desactiva Jekyll, GitHub Pages sigue siendo un servidor 100% estático. Si subes archivos como .py o .yml, el navegador no los ejecutará; solo mostrará su texto o los descargará. El único código que se ejecuta en el lado del cliente es HTML, CSS y JavaScript. Esto no es una desventaja de .nojekyll, sino una limitación inherente a GitHub Pages.

¿Qué pasa si el proyecto crece?
Si en el futuro necesitas funcionalidad backend (como ejecutar Python en vivo para procesar datos), requerirás alojar ese servicio en un servidor externo (como Render, Railway o AWS).

En ese escenario, el archivo .nojekyll se puede borrar sin ningún problema. Al eliminarlo, GitHub Pages volverá a activar Jekyll por defecto. Esto significa que el archivo funciona como un simple "interruptor": se puede quitar en el futuro si se limpian los archivos Markdown problemáticos o si se decide migrar la web a otro generador de sitios estáticos. Su presencia no es permanente ni destructiva.