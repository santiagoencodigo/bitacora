# Automatización de Estadísticas y Actividad en Perfil de GitHub con GitHub Actions y Python

Documentación técnica de la implementación de un sistema autónomo y autoalojado (*self-hosted*) para el perfil de GitHub (`santiagoencodigo/santiagoencodigo`). Este documento detalla cómo se reemplazó una tarjeta de estadísticas externa caída (`vercel.app`) por un generador propio escrito en Python que consume la API GraphQL de GitHub, renderiza una imagen vectorial (`assets/stats.svg`) y actualiza tanto la actividad reciente como las métricas del `README.md` mediante un flujo de trabajo en GitHub Actions con versionado secuencial (`1.0.X`).

---

## Tabla de contenido

- [1. Qué se realizó: Contexto y arquitectura de la solución](#1-qué-se-realizó-contexto-y-arquitectura-de-la-solución)
- [2. Qué es un Workflow en GitHub Actions](#2-qué-es-un-workflow-en-github-actions)
- [3. Qué es un Cron y cómo funciona la programación automática](#3-qué-es-un-cron-y-cómo-funciona-la-programación-automática)
- [4. Qué es un archivo `.yml` y anatomía de `update_readme.yml`](#4-qué-es-un-archivo-yml-y-anatomía-de-update_readmeyml)
  - [4.1 Código completo del workflow](#41-código-completo-del-workflow)
  - [4.2 Desglose lógico paso a paso](#42-desglose-lógico-paso-a-paso)
  - [4.3 Estrategia de commit único consolidado y versionado `1.0.X`](#43-estrategia-de-commit-único-consolidado-y-versionado-10x)
- [5. Generación del SVG con Python y la API GraphQL de GitHub (`generate_stats.py`)](#5-generación-del-svg-con-python-y-la-api-graphql-de-github-generate_statspy)
  - [5.1 Conceptos clave involucrados](#51-conceptos-clave-involucrados)
  - [5.2 Código completo de `scripts/generate_stats.py`](#52-código-completo-de-scriptsgenerate_statspy)
  - [5.3 Explicación técnica del flujo interno](#53-explicación-técnica-del-flujo-interno)
- [6. Tokens y Secrets: Autenticación y seguridad en el repositorio](#6-tokens-y-secrets-autenticación-y-seguridad-en-el-repositorio)
- [7. Ejecución, depuración y verificación en vivo (`workflow_dispatch`)](#7-ejecución-depuración-y-verificación-en-vivo-workflow_dispatch)

---

## 1. Qué se realizó: Contexto y arquitectura de la solución

Originalmente, el perfil de GitHub dependía de un servicio de terceros alojado en Vercel (`github-readme-stats.vercel.app`) para mostrar métricas como *commits*, repositorios, *stars*, *pull requests* y lenguajes principales. Al quedar fuera de servicio o presentar intermitencias, la tarjeta dejó de renderizarse en el perfil.

Para eliminar la dependencia de servidores externos en las estadísticas principales, se diseñó e implementó una arquitectura propia dentro del mismo repositorio `santiagoencodigo/santiagoencodigo`:

1. **Un script en Python (`scripts/generate_stats.py`):** Consulta directamente los datos reales de la cuenta mediante la API GraphQL de GitHub y construye un archivo de imagen vectorial local (`assets/stats.svg`).
2. **Un workflow de GitHub Actions (`.github/workflows/update_readme.yml`):** Orquesta de manera automática cada 12 horas (o bajo demanda manual) la actualización de la actividad reciente en el `README.md` y la regeneración de `assets/stats.svg`.
3. **Un sistema de versionado secuencial (`1.0.X`):** Cada ejecución automática calcula el número de versión siguiente a partir del historial de Git (`1.0.6`, `1.0.7`, etc.) y consolida todos los cambios en **un único commit limpio**, dejando trazabilidad exacta de cada corrida del *cron*.
4. **Integración en `README.md`:** Se reemplazó la URL externa de Vercel por la ruta relativa local `./assets/stats.svg` y se conservaron las etiquetas delimitadoras (`<!--START_SECTION:activity-->` y `<!--END_SECTION:activity-->`) para la lista de actividad reciente.

---

## 2. Qué es un Workflow en GitHub Actions

Un **workflow** (flujo de trabajo) es un proceso automatizado configurable que vive dentro de un repositorio de GitHub, específicamente en la ruta `.github/workflows/`. Permite ejecutar tareas de integración continua, despliegue o mantenimiento (como compilar código, correr pruebas, generar archivos o actualizar documentación) sin intervención humana.

Un workflow se compone de tres elementos principales:

- **Eventos disparadores (`on`):** Definen *cuándo* arranca el proceso (por ejemplo, al hacer `push`, en un horario programado mediante `schedule`, o manualmente con `workflow_dispatch`).
- **Jobs (trabajos):** Son bloques de ejecución que corren en una máquina virtual efímera provista por GitHub (en nuestro caso, `ubuntu-latest`). Cada vez que el workflow corre, GitHub aprovisiona un contenedor Linux limpio, ejecuta las instrucciones y lo destruye al finalizar.
- **Steps (pasos):** Son las tareas individuales y secuenciales dentro de un *job*. Pueden ser acciones reutilizables creadas por la comunidad (`uses: actions/checkout@v4`) o comandos directos de terminal (`run: python scripts/generate_stats.py`).

---

## 3. Qué es un Cron y cómo funciona la programación automática

Un **cron** es un programador de tareas basado en tiempo originario de sistemas operativos Unix/Linux. En GitHub Actions se utiliza bajo la clave `schedule` para indicar con qué frecuencia debe ejecutarse un workflow de forma desatendida.

La sintaxis de una expresión cron consta de **cinco campos separados por espacios** que representan unidades de tiempo en horario **UTC (Tiempo Universal Coordinado)**:

```text
┌───────────── minuto (0 - 59)
│ ┌───────────── hora (0 - 23)
│ │ ┌───────────── día del mes (1 - 31)
│ │ │ ┌───────────── mes (1 - 12)
│ │ │ │ ┌───────────── día de la semana (0 - 6, domingo a sábado)
│ │ │ │ │
* * * * *

```

En este proyecto se configuró la expresión:

```yaml
- cron: "0 */12 * * *"

```

* **`0`:** En el minuto cero de la hora.
* **`*/12`:** Cada 12 horas (es decir, a las `00:00 UTC` y a las `12:00 UTC`, equivalentes a las `7:00 PM` y `7:00 AM` en hora de Colombia `UTC-5`).
* **`* * *`:** Todos los días del mes, todos los meses y todos los días de la semana.

De este modo, el perfil se mantiene actualizado dos veces al día sin necesidad de encender el computador local.

---

## 4. Qué es un archivo `.yml` y anatomía de `update_readme.yml`

**YAML** (*YAML Ain't Markup Language*) es un formato de serialización de datos diseñado para ser legible por humanos. Se utiliza ampliamente para archivos de configuración (`.yml` o `.yaml`) en herramientas DevOps como Docker, Kubernetes y GitHub Actions.

A diferencia de JSON, YAML **no usa llaves `{}` ni corchetes `[]` para estructurar bloques**, sino que depende estrictamente de la **indentación mediante espacios** (nunca tabulaciones) y pares `clave: valor`. Una mala alineación de espacios provoca un error de sintaxis que impide que GitHub reconozca el workflow.

### 4.1 Código completo del workflow

Archivo ubicado en `.github/workflows/update_readme.yml`:

```yaml
name: Update README

on:
  schedule:
    - cron: "0 */12 * * *"
  workflow_dispatch:

jobs:
  update-activity:
    runs-on: ubuntu-latest
    permissions:
      contents: write

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: Calculate next 1.0.X version
        id: version
        run: |
          LAST_VER=$(git log --grep="^1\.0\.[0-9]\+" -n 1 --pretty=format:"%s" | grep -oE "1\.0\.[0-9]+" | head -n 1)
          if [ -z "$LAST_VER" ]; then
            NEXT_NUM=6
          else
            CURR_NUM=${LAST_VER##*.}
            NEXT_NUM=$((CURR_NUM + 1))
          fi
          NEXT_VER="1.0.${NEXT_NUM}"
          echo "next_ver=${NEXT_VER}" >> "$GITHUB_OUTPUT"
          echo "initial_sha=$(git rev-parse HEAD)" >> "$GITHUB_OUTPUT"

      - name: Update GitHub Activity
        uses: TheDanniCraft/activity-log@v1
        with:
          GITHUB_USERNAME: "santiagoencodigo"
          GITHUB_TOKEN: ${{ secrets.GH_PAT }}
          EVENT_LIMIT: 5
          COMMIT_MESSAGE: "${{ steps.version.outputs.next_ver }} - Update README activity and stats"
          IGNORE_EVENTS: '["CreateEvent", "IssuesEvent", "PullRequestEvent", "ReleaseEvent", "ForkEvent", "CommitCommentEvent", "IssueCommentEvent", "PullRequestReviewEvent", "PullRequestReviewCommentEvent", "RepositoryEvent", "WatchEvent", "StarEvent", "PublicEvent", "GollumEvent", "SponsorshipEvent"]'

      - name: Set up Python
        uses: actions/setup-python@v5
        with:
          python-version: "3.11"

      - name: Generate GitHub Stats SVG
        env:
          GITHUB_USERNAME: "santiagoencodigo"
          GITHUB_TOKEN: ${{ secrets.GH_PAT }}
        run: python scripts/generate_stats.py

      - name: Consolidate SVG into single 1.0.X commit
        run: |
          git config --local user.email "github-actions[bot]@users.noreply.github.com"
          git config --local user.name "github-actions[bot]"
          git fetch origin main

          # Sincronizar con el commit que pudo haber creado activity-log en remoto
          git reset --soft origin/main

          git add README.md assets/stats.svg
          if ! git diff --staged --quiet; then
            CURRENT_SHA=$(git rev-parse origin/main)
            if [ "$CURRENT_SHA" != "${{ steps.version.outputs.initial_sha }}" ]; then
              # activity-log ya creó el commit 1.0.X: integramos el SVG en ese mismo commit
              git commit --amend --no-edit
              git push --force-with-lease origin main
            else
              # activity-log no hizo cambios: creamos el commit 1.0.X con el SVG
              git commit -m "${{ steps.version.outputs.next_ver }} - Update README activity and stats"
              git push origin main
            fi
          fi

```

### 4.2 Desglose lógico paso a paso

1. **Disparadores (`on`):** Combina `schedule` (ejecución automática cada 12 horas) y `workflow_dispatch` (habilita el botón manual *Run workflow* en la pestaña *Actions* de GitHub).
2. **Entorno y permisos (`jobs.update-activity`):** Levanta un servidor virtual `ubuntu-latest` y asigna `permissions: contents: write` para autorizar la escritura de archivos y el envío de *commits* al repositorio.
3. **Descarga con historial completo (`Checkout repository`):** Usa `actions/checkout@v4` con `fetch-depth: 0`. Traer todo el historial de Git (y no solo el último *commit*) es indispensable para inspeccionar hacia atrás cuál fue la última versión `1.0.X`.
4. **Cálculo de versión (`Calculate next 1.0.X version`):** Busca en `git log` el último mensaje que empiece por `1.0.<número>`, extrae ese número, le suma `1` y exporta tanto `next_ver` (ej. `1.0.7`) como el hash inicial `initial_sha` hacia `$GITHUB_OUTPUT` para que pasos posteriores puedan leerlos.
5. **Actualización de actividad (`Update GitHub Activity`):** Ejecuta la acción `TheDanniCraft/activity-log@v1`, que consulta los últimos 5 eventos relevantes del usuario (ignorando eventos ruidosos como *stars*, *forks* o creación de ramas) y actualiza el bloque entre `<!--START_SECTION:activity-->` y `<!--END_SECTION:activity-->` en el `README.md`.
6. **Entorno Python (`Set up Python`):** Configura Python `3.11` en el *runner*.
7. **Generación del gráfico (`Generate GitHub Stats SVG`):** Inyecta `GITHUB_USERNAME` y `GITHUB_TOKEN` como variables de entorno y ejecuta `scripts/generate_stats.py` para escribir el archivo `assets/stats.svg`.
8. **Consolidación en un solo commit (`Consolidate SVG into single 1.0.X commit`):** Unifica el resultado en el historial de Git.

### 4.3 Estrategia de commit único consolidado y versionado `1.0.X`

Un reto técnico importante fue evitar que cada ejecución generara dos *commits* separados (uno hecho internamente por `activity-log` y otro hecho por nuestro script para `assets/stats.svg`) o que uno de ellos quedara sin numeración correlativa.

La solución consistió en pasar `${{ steps.version.outputs.next_ver }}` directamente al parámetro `COMMIT_MESSAGE` de `activity-log` y comparar al final el hash remoto `origin/main` contra `initial_sha`:

* **Si `activity-log` y el SVG cambiaron:** `activity-log` ya subió el commit `1.0.X`; el paso final descarga esa referencia con `git fetch` y `git reset --soft origin/main`, añade `assets/stats.svg` y ejecuta `git commit --amend --no-edit` seguido de `git push --force-with-lease origin main`. De esta forma, ambos cambios quedan fusionados en **un único commit** con el mismo número de versión.
* **Si solo cambió el SVG:** `CURRENT_SHA` sigue siendo igual a `initial_sha`, por lo que se crea un commit normal con `1.0.X` y se empuja con `git push origin main`.
* **Si no hubo cambios en ningún archivo:** `git diff --staged --quiet` detecta que no hay nada que subir y finaliza sin crear *commits* vacíos ni avanzar el contador innecesariamente.

---

## 5. Generación del SVG con Python y la API GraphQL de GitHub (`generate_stats.py`)

En lugar de depender de librerías pesadas o servidores externos, se desarrolló un *script* autocontenido usando únicamente la **librería estándar de Python** (`html`, `json`, `os`, `urllib.request` y `datetime`), eliminando la necesidad de instalar dependencias con `pip`.

### 5.1 Conceptos clave involucrados

* **API GraphQL de GitHub (`https://api.github.com/graphql`):** A diferencia de una API REST tradicional (donde habría que hacer múltiples peticiones HTTP por cada repositorio para sumar estrellas y lenguajes), GraphQL permite enviar una única consulta estructurada y recibir exactamente los campos solicitados en una sola respuesta JSON.
* **SVG (*Scalable Vector Graphics*):** Es un formato de imagen basado en texto XML que describe figuras geométricas (`<rect>`, `<circle>`, `<line>`), estilos CSS internos (`<style>`) y tipografía (`<text>`). Al ser código XML puro, Python puede construirlo dinámicamente mediante cadenas formateadas (*f-strings*) y guardarlo como un archivo `.svg` que GitHub renderiza de forma nativa en el `README.md`.
* **Sanitización XML con `html.escape()`:** Todo texto dinámico (nombre de usuario, nombres de lenguajes o colores hexadecimales) se pasa por `html.escape()` para evitar que caracteres como `&`, `<` o `>` rompan la estructura XML del SVG.
* **Marcas de tiempo en UTC (`datetime.now(timezone.utc)`):** Se emplea la API moderna con zona horaria explícita (reemplazando el obsoleto `datetime.utcnow()`) para estampar la fecha exacta de la última generación en el pie de la tarjeta.

### 5.2 Código completo de `scripts/generate_stats.py`

```python
import html
import json
import os
import urllib.request
from datetime import datetime, timezone

USERNAME = os.environ.get("GITHUB_USERNAME", "santiagoencodigo")
TOKEN = os.environ.get("GITHUB_TOKEN", "")
OUTPUT_PATH = "assets/stats.svg"


def github_request(url, query=None):
    headers = {
        "Authorization": f"Bearer {TOKEN}",
        "User-Agent": f"{USERNAME}-stats-generator",
        "Accept": "application/vnd.github.v3+json",
    }
    data = json.dumps({"query": query}).encode("utf-8") if query else None
    req = urllib.request.Request(url, data=data, headers=headers)
    with urllib.request.urlopen(req) as resp:
        return json.loads(resp.read().decode("utf-8"))


def get_stats():
    graphql_query = f"""
    query {{
      user(login: "{USERNAME}") {{
        repositories(first: 100, ownerAffiliations: OWNER, isFork: false) {{
          totalCount
          nodes {{
            stargazerCount
            languages(first: 5, orderBy: {{field: SIZE, direction: DESC}}) {{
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
    res = github_request("[https://api.github.com/graphql](https://api.github.com/graphql)", query=graphql_query)
    user = res["data"]["user"]

    repos = user["repositories"]["nodes"]
    total_repos = user["repositories"]["totalCount"]
    total_stars = sum(repo["stargazerCount"] for repo in repos)

    contrib = user["contributionsCollection"]
    total_commits = (
        contrib["totalCommitContributions"]
        + contrib["restrictedContributionsCount"]
    )
    total_prs = contrib["totalPullRequestContributions"]
    total_issues = contrib["totalIssueContributions"]

    lang_sizes = {}
    lang_colors = {}
    for repo in repos:
        for edge in repo["languages"]["edges"]:
            name = edge["node"]["name"]
            color = edge["node"]["color"] or "#58a6ff"
            lang_sizes[name] = lang_sizes.get(name, 0) + edge["size"]
            lang_colors[name] = color

    top_langs = sorted(lang_sizes.items(), key=lambda x: x[1], reverse=True)[:3]
    total_bytes = sum(size for _, size in top_langs) or 1
    top_langs_pct = [
        (name, round((size / total_bytes) * 100, 1), lang_colors[name])
        for name, size in top_langs
    ]

    return {
        "repos": total_repos,
        "stars": total_stars,
        "commits": total_commits,
        "prs": total_prs,
        "issues": total_issues,
        "top_langs": top_langs_pct,
    }


def render_svg(stats):
    safe_username = html.escape(USERNAME)
    langs_svg = ""
    x_offset = 25
    for name, pct, color in stats["top_langs"]:
        safe_name = html.escape(name)
        safe_color = html.escape(color)
        langs_svg += f"""
        <circle cx="{x_offset}" cy="178" r="5" fill="{safe_color}" />
        <text x="{x_offset + 12}" y="182" class="lang-text">{safe_name} ({pct}%)</text>
        """
        x_offset += 140

    updated_at = datetime.now(timezone.utc).strftime("%Y-%m-%d")

    return f"""<svg width="480" height="210" viewBox="0 0 480 210" fill="none" xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)">
  <style>
    .bg {{ fill: #0d1117; stroke: #30363d; stroke-width: 1px; rx: 10px; }}
    .title {{ font: 600 16px 'Segoe UI', Ubuntu, Sans-Serif; fill: #58a6ff; }}
    .label {{ font: 400 13px 'Segoe UI', Ubuntu, Sans-Serif; fill: #c9d1d9; }}
    .value {{ font: 700 13px 'Segoe UI', Ubuntu, Sans-Serif; fill: #f0f6fc; }}
    .section {{ font: 600 12px 'Segoe UI', Ubuntu, Sans-Serif; fill: #8b949e; text-transform: uppercase; letter-spacing: 0.5px; }}
    .lang-text {{ font: 400 12px 'Segoe UI', Ubuntu, Sans-Serif; fill: #c9d1d9; }}
    .footer {{ font: 400 10px 'Segoe UI', Ubuntu, Sans-Serif; fill: #484f58; }}
  </style>

  <rect x="0.5" y="0.5" width="479" height="209" class="bg" />

  <text x="25" y="34" class="title">{safe_username} · GitHub Stats</text>
  <line x1="25" y1="48" x2="455" y2="48" stroke="#21262d" stroke-width="1" />

  <!-- Columna Izquierda -->
  <text x="25" y="75" class="label">Commits (último año):</text>
  <text x="195" y="75" class="value">{stats['commits']}</text>

  <text x="25" y="102" class="label">Repositorios propios:</text>
  <text x="195" y="102" class="value">{stats['repos']}</text>

  <!-- Columna Derecha -->
  <text x="255" y="75" class="label">Stars recibidas:</text>
  <text x="415" y="75" class="value">{stats['stars']}</text>

  <text x="255" y="102" class="label">Pull Requests:</text>
  <text x="415" y="102" class="value">{stats['prs']}</text>

  <line x1="25" y1="125" x2="455" y2="125" stroke="#21262d" stroke-width="1" />
  <text x="25" y="150" class="section">Top Lenguajes</text>
  {langs_svg}

  <text x="455" y="198" text-anchor="end" class="footer">Actualizado: {updated_at} UTC</text>
</svg>
"""


if __name__ == "__main__":
    os.makedirs(os.path.dirname(OUTPUT_PATH), exist_ok=True)
    data = get_stats()
    svg_content = render_svg(data)
    with open(OUTPUT_PATH, "w", encoding="utf-8") as f:
        f.write(svg_content)
    print(f"SVG generado exitosamente en {OUTPUT_PATH}")

```

### 5.3 Explicación técnica del flujo interno

1. **`github_request(url, query)`:** Construye una petición HTTP POST enviando el encabezado `Authorization: Bearer <TOKEN>` y el cuerpo JSON con la consulta GraphQL.
2. **`get_stats()`:**
* Filtra únicamente los repositorios donde el usuario es propietario (`ownerAffiliations: OWNER`) y descarta *forks* (`isFork: false`) para reflejar código propio.
* Suma `totalCommitContributions` y `restrictedContributionsCount` para contabilizar tanto contribuciones públicas como privadas del último año.
* Recorre los bytes de cada lenguaje en todos los repositorios propios, acumula su tamaño total junto con el color oficial asignado por GitHub, ordena de mayor a menor y calcula el porcentaje relativo del Top 3.


3. **`render_svg(stats)`:** Inserta las métricas calculadas dentro de una plantilla SVG de `480x210` píxeles estilizada con la paleta oscura oficial de GitHub (`#0d1117` de fondo, `#30363d` de borde y `#58a6ff` de acento).
4. **Bloque principal (`__main__`):** Crea la carpeta `assets/` automáticamente si no existe (`os.makedirs(..., exist_ok=True)`) y escribe el archivo resultante en `assets/stats.svg`.

---

## 6. Tokens y Secrets: Autenticación y seguridad en el repositorio

Para que un proceso automatizado consulte datos privados/contribuciones restringidas en la API de GitHub y realice *commits* en el repositorio, necesita credenciales válidas sin exponerlas en el código fuente.

* **Personal Access Token (PAT):** Es una llave criptográfica generada desde **Settings → Developer settings → Personal access tokens** en la cuenta de GitHub. Reemplaza el uso de contraseñas tradicionales en operaciones por HTTPS y API, permitiendo delimitar permisos específicos (como el *scope* `repo`).
* **Repository Secrets (`GH_PAT`):** Son variables cifradas almacenadas en **Settings → Secrets and variables → Actions** dentro del repositorio. Al referenciar `${{ secrets.GH_PAT }}` en el archivo `.yml`, GitHub inyecta su valor en tiempo de ejecución y lo enmascara automáticamente (`***`) en los logs públicos para evitar filtraciones.

### Incidencias de autenticación resueltas durante la implementación

1. **Autenticación HTTPS local (`Invalid username or token`):** Al intentar hacer `git push origin main` desde PowerShell, Git rechazó la contraseña de cuenta porque GitHub exige un PAT para operaciones Git por HTTPS.
2. **Error `401 Bad credentials` en GitHub Actions (`Run #151`):** Durante la primera prueba del workflow, el paso `Update GitHub Activity` falló con código HTTP `401` al consultar `https://api.github.com/user/starred` debido a que el secreto `GH_PAT` almacenado previamente había expirado o era inválido. Al generar un nuevo PAT con alcance `repo` y actualizar el campo `Value` del secreto `GH_PAT`, la autenticación quedó restablecida.

---

## 7. Ejecución, depuración y verificación en vivo (`workflow_dispatch`)

Una vez subidos el `README.md` (con el commit manual `1.0.6`), `scripts/generate_stats.py` y `.github/workflows/update_readme.yml`, se validó todo el sistema mediante una ejecución manual (`workflow_dispatch`) desde la pestaña **Actions → Update README**:

1. **Ejecución `Update README #152` (`succeeded in 22s`):** Todos los *steps* finalizaron en verde sin advertencias ni errores de credenciales.
2. **Continuidad del versionado secuencial:** El workflow detectó automáticamente el commit manual `1.0.6`, calculó `1.0.7` y generó un único commit consolidado:
```text
[main ......] 1.0.7 - Update README activity and stats
1 file changed, 45 insertions(+)
create mode 100000 assets/stats.svg

```


3. **Verificación visual en el perfil:** Al abrir la página principal de `github.com/santiagoencodigo`, el `README.md` renderizó correctamente tanto la lista de **Actividad reciente** como la nueva tarjeta **`santiagoencodigo · GitHub Stats`** (`673` commits en el último año, `6` repositorios propios, `2` stars recibidas, `1` pull request y Top Lenguajes: `HTML 77.5%`, `CSS 13.1%`, `JavaScript 9.3%`), quedando el sistema 100% operativo y autónomo.

---

> Gracias por leer.