# 06-actualizacion-readme-github-actions.md

Este documento es la continuación de `05-automatizacion-readme-github-actions.md`, ubicado en esta misma carpeta. En el archivo anterior dejamos funcionando la base de la automatización con GitHub Actions, el script encargado de generar la tarjeta de estadísticas y la actualización periódica de la actividad reciente. Ahora voy a documentar cómo amplié esa solución para dejar de mostrar únicamente los tres lenguajes principales y pasar a listar todos los lenguajes que he utilizado en GitHub, además de los problemas técnicos que aparecieron por el camino y cómo los fui resolviendo.

En resumen, en este documento explico la limitación inicial del script de estadísticas, la decisión de mantener la consulta de repositorios propios y de colaboración sin ponderaciones extra, los cambios completos y separados por bloques en `scripts/generate_stats.py`, en `.github/workflows/update_readme.yml` y en `README.md`, el fallo que hacía que el flujo de trabajo no reflejara los cambios en el README, el conflicto que me obligó a usar Vim durante un `git pull`, el tiempo de caché de GitHub que me hizo pensar que la imagen no cargaba y, finalmente, el resultado visual con la nueva tarjeta de lenguajes completamente operativa.

## Tabla de contenido

1. Problemática inicial: mostrar todos los lenguajes
2. Cambios en scripts/generate_stats.py
3. Cambios en .github/workflows/update_readme.yml
4. Cambios en README.md
5. Primer fallo: por qué el workflow no afectaba el README
6. Problemas con Git, el pull y el editor Vim
7. Tiempo de espera y caché de GitHub
8. Resultado final

---

## Problemática inicial: mostrar todos los lenguajes

Todo empezó cuando revisé la tarjeta de estadísticas de mi perfil. En ese momento el archivo `generate_stats.py` consultaba la API de GraphQL de GitHub, pero tenía dos limitaciones claras. Primero, pedía únicamente los primeros cinco lenguajes de cada repositorio. Segundo, en Python recortaba la lista con `[:3]` para quedarse solo con los tres principales. El resultado era que en la tarjeta solo aparecían tres lenguajes y el porcentaje se calculaba únicamente sobre esos tres, dejando fuera el resto de tecnologías que había tocado en mis repositorios.

Ahí fue cuando me dije que necesitábamos actualizar el script. Quería analizar el código y la estructura de archivos porque teníamos lo de `TOP LENGUAJES` y yo quería poner todos los lenguajes que hubiéramos manejado en GitHub.

También me surgió la duda de si debíamos contar los lenguajes de los commits donde había hecho contribuciones en otros repositorios. Para eso analicé cómo funcionaba la consulta original de GraphQL:

```graphql
# Consulta original: solo traía repositorios de los que era dueño
repositories(first: 100, ownerAffiliations: OWNER, isFork: false) {
  totalCount
  nodes {
    # ...
  }
}
```

La primera idea fue ampliar el filtro a `[OWNER, COLLABORATOR, ORGANIZATION_MEMBER]`. Luego probé una variante que consultaba `commitContributionsByRepository` y aplicaba un peso proporcional a los commits para no dejar que un repositorio ajeno y enorme aplastara mis propios porcentajes:

```graphql
# Alternativa que evalué: buscar repos donde hubo commits aunque no fuera colaborador directo
commitContributionsByRepository(maxRepositories: 100) {
  contributions {
    totalCount
  }
  repository {
    nameWithOwner
    languages(first: 50, orderBy: {field: SIZE, direction: DESC}) {
      edges {
        size
        node {
          name
          color
        }
      }
    }
  }
}
```

Sin embargo, descarté esa segunda versión porque en todos los repositorios en los que participo ya figuro como contribuyente directo, colaborador o miembro de la organización. Por lo tanto, con `ownerAffiliations: [OWNER, COLLABORATOR, ORGANIZATION_MEMBER]` los repositorios ya entran con peso real y sin necesidad de ponderaciones artificiales que pudieran distorsionar los porcentajes.

---

## Cambios en scripts/generate_stats.py

El primer archivo que modifiqué fue `scripts/generate_stats.py`. Originalmente la consulta GraphQL pedía `languages(first: 5)`, Python sumaba solo los tres primeros lenguajes y el SVG se dibujaba con un tamaño fijo de `480x210`, colocando los tres lenguajes en una sola fila horizontal que avanzaba de 140 en 140 píxeles. Ese diseño no servía para mostrar más de tres lenguajes porque se salían de la tarjeta.

### Consulta GraphQL ampliada

Primero cambié la consulta para incluir repositorios propios y colaborativos y para traer hasta 50 lenguajes por repositorio:

```python
graphql_query = f"""
query {{
  user(login: "{USERNAME}") {{
    # Incluye repos propios, donde soy colaborador y de organizaciones
    repositories(first: 100, ownerAffiliations: [OWNER, COLLABORATOR, ORGANIZATION_MEMBER], isFork: false) {{
      totalCount
      nodes {{
        stargazerCount
        # Subimos el límite de 5 a 50 lenguajes por repositorio
        languages(first: 50, orderBy: {{field: SIZE, direction: DESC}}) {{
          edges {{
            size
            node {{
              name
              color
            }}
          }}
        }}
      }}
    }}
    contributionsCollection {{
      totalCommitContributions
      totalPullRequestContributions
      totalIssueContributions
      restrictedContributionsCount
    }}
  }}
}}
"""
```

### Acumulación de todos los lenguajes y porcentajes reales

Luego eliminé el recorte `[:3]` y el cálculo antiguo que sumaba solo los tamaños de los tres primeros. Ahora recorro todos los repositorios, acumulo todos los tamaños en `lang_sizes`, guardo el color de cada lenguaje en `lang_colors` y calculo el total real de bytes:

```python
lang_sizes = {}
lang_colors = {}

# Recorre todos los repositorios y suma los bytes de cada lenguaje
for repo in repos:
    for edge in repo["languages"]["edges"]:
        size = edge["size"]
        if size <= 0:
            continue
        name = edge["node"]["name"]
        color = edge["node"]["color"] or "#8b949e"
        lang_sizes[name] = lang_sizes.get(name, 0) + size
        lang_colors[name] = color

# El total ahora es la suma de todos los lenguajes, no solo de los tres primeros
total_bytes = sum(lang_sizes.values()) or 1

# Ordena todos los lenguajes de mayor a menor tamaño
sorted_langs = sorted(lang_sizes.items(), key=lambda x: x[1], reverse=True)

# Genera la lista completa con el porcentaje real sobre el total
all_langs = [
    (name, (size / total_bytes) * 100, lang_colors[name], size)
    for name, size in sorted_langs
]
```

### Barra apilada proporcional

En la función `render_svg` rehice por completo el dibujo. Primero agregué una barra apilada proporcional de 430 píxeles de ancho, desde `x=25` hasta `x=455`, ubicada en `y=162` con `height=8` y un `clipPath` con bordes redondeados:

```python
# Barra apilada estilo GitHub de 430px de ancho (de x=25 a 455)
bar_svg = ""
current_x = 25.0
bar_width = 430.0

# Por cada lenguaje calcula su segmento según su proporción sobre el total
for name, pct, color, size in langs:
    seg_w = (size / total_bytes) * bar_width
    if seg_w > 0:
        bar_svg += (
            f'<rect x="{current_x:.2f}" y="162" width="{seg_w:.2f}" '
            f'height="8" fill="{html.escape(color)}" />'
        )
        current_x += seg_w
```

Y en el bloque SVG de la barra uso un `clipPath` para que los extremos queden redondeados sin afectar la sanitización de GitHub:

```xml
<!-- Recorte con bordes redondeados para la barra apilada -->
<clipPath id="bar-clip">
  <rect x="25" y="162" width="430" height="8" rx="4" />
</clipPath>

<!-- Fondo gris y segmentos de colores dentro del recorte -->
<g clip-path="url(#bar-clip)">
  <rect x="25" y="162" width="430" height="8" fill="#21262d" />
  {bar_svg}
</g>
```

### Grilla dinámica de dos columnas y altura automática

Reemplacé la fila de tres lenguajes por una grilla dinámica de dos columnas. Cada elemento se posiciona según su índice y la altura del SVG se calcula de acuerdo a la cantidad de filas:

```python
# Grilla de 2 columnas para todos los lenguajes
langs_grid_svg = ""
row_height = 24

for idx, (name, pct, color, size) in enumerate(langs):
    # Calcula columna (0 o 1) y fila según el índice
    col = idx % 2
    row = idx // 2

    # Columna izquierda en x=25, columna derecha en x=250
    x = 25 if col == 0 else 250
    y = 194 + row * row_height

    # Recorta nombres largos para que no se salgan de la columna
    display_name = name if len(name) <= 15 else name[:14] + "…"
    safe_name = html.escape(display_name)
    safe_color = html.escape(color)

    langs_grid_svg += f"""
    <circle cx="{x + 5}" cy="{y - 4}" r="4.5" fill="{safe_color}" />
    <text x="{x + 15}" y="{y}" class="lang-text">{safe_name}</text>
    <text x="{x + 205}" y="{y}" text-anchor="end" class="lang-pct">{pct_str}</text>
    """

# Calcula cuántas filas hay y ajusta la altura total del SVG
rows = max(1, (len(langs) + 1) // 2)
grid_bottom = 194 + (rows - 1) * row_height
svg_height = max(225, grid_bottom + 32)
```

### Correcciones de XML y sanitización para GitHub

También corregí varios detalles de validez XML que GitHub exige para renderizar SVG. El primero y más importante fue escapar el signo menor que en los porcentajes menores al 0.1%:

```python
# Importante: escapar "<" como "&lt;" para no romper el XML del SVG
pct_str = f"{pct:.1f}%" if pct >= 0.1 else "&lt;0.1%"
```

Si se deja un `<` literal dentro de un `<text>`, el XML se rompe y GitHub devuelve el error de imagen inválida. Además, puse explícitamente `xmlns="http://www.w3.org/2000/svg"` en la etiqueta `<svg>` y moví el `rx="10"` del bloque CSS al atributo del `<rect>` de fondo, para evitar que el sanitizador de GitHub rechace la propiedad dentro del estilo:

```xml
<!-- Etiqueta raíz con xmlns explícito y bordes redondeados como atributo -->
<svg xmlns="http://www.w3.org/2000/svg" width="480" height="{svg_height}" viewBox="0 0 480 {svg_height}" fill="none">
  <style>
    .bg { fill: #0d1117; stroke: #30363d; stroke-width: 1px; }
  </style>

  <!-- rx como atributo directo en el rect, no dentro del CSS -->
  <rect x="0.5" y="0.5" width="479" height="{svg_height - 1}" rx="10" class="bg" />
```

---

## Cambios en .github/workflows/update_readme.yml

En el flujo de trabajo `update_readme.yml` ya existía toda la lógica para ejecutarse cada 12 horas y de forma manual con `workflow_dispatch`, calcular la siguiente versión `1.0.X` a partir del historial de commits, ejecutar `TheDanniCraft/activity-log@v1` para actualizar la actividad reciente, configurar Python 3.11, correr `scripts/generate_stats.py` y consolidar todo en un solo commit.

El problema estaba en el paso final de consolidación. El código original hacía lo siguiente:

```bash
# Código original con el problema
git fetch origin main
git reset --soft origin/main
# Al hacer git add del README local, se sobrescribía el README actualizado en remoto
git add README.md assets/stats.svg
```

Cuando `TheDanniCraft/activity-log@v1` se ejecutaba, actualizaba el `README.md` y subía un commit al remoto. Pero el runner seguía teniendo en su copia local el `README.md` anterior, sin la actividad reciente. Al hacer `git reset --soft origin/main` y luego `git add README.md`, mi copia local vieja del README sobrescribía la versión actualizada que ya estaba en `origin/main`, y después `git commit --amend` y `git push --force-with-lease` borraban la actividad del repositorio remoto.

La solución fue modificar el paso `Consolidate SVG into single 1.0.X commit` para restaurar el README desde el remoto antes de preparar el commit y agregar únicamente el SVG nuevo:

```bash
# Configura la identidad del bot que hará el commit
git config --local user.email "github-actions[bot]@users.noreply.github.com"
git config --local user.name "github-actions[bot]"

# Trae los últimos cambios del remoto
git fetch origin main

# Mueve el puntero HEAD al último commit remoto sin tocar el working tree
git reset --soft origin/main

# Restaura el README desde el remoto para conservar la actividad reciente
git checkout origin/main -- README.md

# Solo agrega la tarjeta SVG recién generada
git add assets/stats.svg

# Si hay cambios preparados, decide si enmienda el commit de actividad o crea uno nuevo
if ! git diff --staged --quiet; then
  CURRENT_SHA=$(git rev-parse origin/main)
  if [ "$CURRENT_SHA" != "${{ steps.version.outputs.initial_sha }}" ]; then
    # activity-log ya creó el commit 1.0.X: integra el SVG en ese mismo commit
    git commit --amend --no-edit
    git push --force-with-lease origin main
  else
    # activity-log no hizo cambios: crea el commit 1.0.X con el SVG
    git commit -m "${{ steps.version.outputs.next_ver }} - Update stats"
    git push origin main
  fi
fi
```

---

## Cambios en README.md

En el `README.md` eliminé la antigua sección de `Stack & Tools` que tenía iconos estáticos de lenguajes y herramientas, y la reemplacé por una sección más pequeña llamada `Frameworks & Entorno`. La razón es que ahora todos los lenguajes de programación se muestran dinámicamente en la tarjeta SVG, así que mantener iconos duplicados de HTML, CSS, JavaScript o Python carecía de sentido. En `Frameworks & Entorno` dejé solo los elementos que GitHub no detecta como lenguajes de programación puros, como Django, Bootstrap, MySQL, SQLite, Git y VS Code:

```markdown
<!-- Solo frameworks y herramientas que no aparecen como lenguajes en el SVG -->
### Frameworks & Entorno

<p align="left">
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg" height="40" alt="Django" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg" height="40" alt="Bootstrap" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" height="40" alt="MySQL" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlite/sqlite-original.svg" height="40" alt="SQLite" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" height="40" alt="Git" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" height="40" alt="VS Code" />
</p>

**Aprendiendo:** `Django` · `Claude` &nbsp;|&nbsp; **Herramientas diarias:** `VS Code` · `Git Bash` · `Obsidian`
```

El otro cambio importante en el README fue la referencia a la imagen de estadísticas. Al principio usaba una ruta relativa `./assets/stats.svg`, pero GitHub aplica caché y reescritura de rutas de forma estricta, así que la cambié por la URL absoluta de contenido raw con un parámetro de versión para forzar la recarga:

```markdown
<!-- URL raw absoluta con ?v=2 para saltar la caché de imágenes de GitHub -->
<div align="center">

[![Santiago's GitHub Stats](https://raw.githubusercontent.com/santiagoencodigo/santiagoencodigo/main/assets/stats.svg?v=2)](https://github.com/santiagoencodigo)

</div>
```

Cada vez que hago un cambio visual grande en el SVG incremento el número de `?v=2` a `?v=3` o superior para saltar la caché de GitHub Camo.

---

## Primer fallo: por qué el workflow no afectaba el README

Cuando hice el primer commit con todos estos cambios y ejecuté manualmente el flujo desde la pestaña Actions, el resultado fue el icono verde de éxito, pero al revisar mi perfil el README no mostraba la actividad reciente y el SVG seguía viéndose igual o aparecía como imagen rota.

Al analizar el historial de commits del repositorio vi dos pistas claras. En la lista de archivos, el commit `1.0.38 - Update README activity and stats` solo había modificado la carpeta `assets`, mientras que `README.md` seguía marcado con la versión `1.0.37`. Eso confirmaba que el paso de consolidación estaba descartando el README actualizado por `activity-log` debido al `git reset --soft` y al `git add README.md` que sobrescribía la versión buena con la local vacía.

La segunda pista era el error al abrir `assets/stats.svg` directamente en GitHub, donde aparecía el mensaje `Error rendering embedded code. Invalid image source.`. Eso ocurría porque el SVG contenía `<0.1%` sin escapar cuando algún lenguaje tenía menos del 0.1%, lo que invalidaba el XML. También influía que la vista previa de GitHub es estricta con el `xmlns` y con ciertas propiedades CSS como `rx` dentro de `<style>`.

Para corregirlo apliqué tres cambios específicos. Primero, en `generate_stats.py` escapé el porcentaje menor a 0.1% para que el XML fuera válido:

```python
# Antes rompía el XML porque el "<" se interpretaba como etiqueta sin cerrar
# pct_str = f"{pct:.1f}%" if pct >= 0.1 else "<0.1%"

# Ahora se escapa correctamente como entidad XML
pct_str = f"{pct:.1f}%" if pct >= 0.1 else "&lt;0.1%"
```

Segundo, corregí el paso final del workflow para no pisar el README remoto:

```bash
# Restaura el README con la actividad reciente y solo prepara el SVG
git checkout origin/main -- README.md
git add assets/stats.svg
```

Y tercero, actualicé la URL de la imagen en `README.md` a la ruta raw absoluta con el parámetro de versión `?v=2`.

---

## Problemas con Git, el pull y el editor Vim

Después de corregir los archivos, cuando intenté subir los cambios con `git push`, Git me rechazó el envío porque el repositorio remoto tenía commits nuevos generados por el propio workflow. Entonces ejecuté un `git pull` para traer los cambios de `origin/main` e integrarlos con los míos.

Como las ramas habían divergido, Git intentó hacer un merge y abrió automáticamente el editor Vim con el archivo `.git/MERGE_MSG` para que escribiera el mensaje de confirmación del merge. En pantalla aparecía el texto `Merge branch 'main' of https://github.com/santiagoencodigo/santiagoencodigo` con varias líneas de comentarios y el cursor al inicio.

Vim es un editor de texto que funciona por modos y que Git usa por defecto en muchos entornos cuando no hay otro configurado. Al abrirse en modo normal, no basta con escribir directamente porque las teclas se interpretan como comandos. Para salir guardando el mensaje de merge, tuve que presionar `Esc` para asegurarme de estar en modo normal, luego escribir `:wq` y presionar `Enter`. El comando `:w` guarda y `:q` cierra el editor, con lo cual Git completó el commit de merge y pude continuar con el flujo normal.

Estos son los atajos y comandos básicos que utilicé o consideré en ese momento:

```text
Esc           -> asegura el modo normal dentro de Vim
:wq + Enter   -> guarda el archivo y sale de Vim
ZZ            -> atajo en mayúsculas para guardar y salir directo
:q! + Enter   -> sale sin guardar (útil si quieres abortar el merge)
```

También es posible cambiar el editor por defecto de Git a Nano o a VS Code para evitar toparse con Vim en el futuro:

```bash
# Cambiar el editor por defecto de Git a Nano
git config --global core.editor "nano"

# O cambiarlo a VS Code si lo tienes instalado
git config --global core.editor "code --wait"
```

---

## Tiempo de espera y caché de GitHub

Una vez resuelto el conflicto y con el workflow ejecutado correctamente, volví a correr el flujo desde Actions. El proceso terminó en verde y la actividad reciente sí apareció esta vez, pero la tarjeta de estadísticas seguía sin renderizarse en el README. En ese momento pensé que todavía había un error en el código.

Sin embargo, no era un fallo de la generación sino un tema de tiempo y caché. GitHub almacena en caché las imágenes servidas a través de `raw.githubusercontent.com` y su proxy interno, por lo que los cambios en el SVG no se reflejan de manera instantánea aunque el commit ya esté en el repositorio. Después de esperar unos minutos y recargar el perfil, la imagen apareció completa y actualizada.

La lección práctica fue que, cuando se modifica un SVG referenciado en el README, conviene esperar un rato, verificar el archivo directamente en la vista Raw del repositorio y, si es necesario, subir el parámetro de versión en la URL para forzar la recarga.

---

## Resultado final

Con todo corregido y tras el tiempo de propagación, el resultado final fue exactamente el esperado. El archivo `scripts/generate_stats.py` ahora genera la tarjeta dinámica con la barra proporcional y la lista completa de los siete lenguajes detectados en mis repositorios: HTML con 60.6%, JavaScript con 13.4%, CSS con 12.8%, Python con 9.8%, PHP con 2.0%, Blade con 1.4% y Hack con menos del 0.1%. La tarjeta también muestra los 694 commits del último año, 12 repositorios entre propios y de colaboración, 5 estrellas y 1 pull request.

El flujo de GitHub Actions actualiza esta tarjeta y la actividad reciente de forma automática cada 12 horas, consolidando los cambios en un único commit de versión `1.0.X`, sin pisar el README ni perder la lista de commits recientes.

Así es como se ve la tarjeta final renderizada en mi perfil de GitHub:

[![Santiago's GitHub Stats](https://raw.githubusercontent.com/santiagoencodigo/santiagoencodigo/main/assets/stats.svg)](https://github.com/santiagoencodigo)