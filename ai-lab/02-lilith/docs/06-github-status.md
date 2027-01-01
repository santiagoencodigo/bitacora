# Estado del despliegue · 30/12/2026

Registro técnico del incidente de publicación en GitHub Pages que afectó a `santiagoencodigo/bitacora` (Lilith Streetwear) y aclaración sobre el error independiente del repositorio `analisis-y-desarrollo-de-software`.

<img src="../assets/img/test/06-github-status-fail.png">

---

## 1. Situación en `santiagoencodigo/bitacora`

- **Workflow:** `pages build and deployment #254`
- **Estado observado:** `build` → `Waiting for a runner to pick up this job...` durante más de 1 h 48 min.
- **Código y configuración local:**
  - `bitacora/.nojekyll` presente en la raíz del repositorio.
  - Commit `3.2.2-4` subido correctamente (`R2`, `R3`, `R5`).
  - Sin errores en consola ni en archivos del proyecto.
- **Conclusión:** el bloqueo **no es un fallo de Lilith ni de la configuración de Pages**. Es una incidencia externa de GitHub Actions.

---

## 2. Causa confirmada (GitHub Status)

Consulta realizada en `https://www.githubstatus.com`:

> **Run start delays for self-hosted and larger runners**
>
> **Update (30/12/2026 · 20:53 UTC):** *We are investigating similar impact to standard runners along with self-hosted and larger runners.*
>
> *Delayed runner assignments are caused by a backlog of runner update events awaiting processing. Part of the mitigation of the Actions incident earlier today increased volume of runner update events. The consumers of those events were unable to keep up with the increased event production rate until the source of the increased event production was disabled at 19:36 UTC. Consumers are slowly catching up while we continue to evaluate options to accelerate event processing for faster full mitigation.*

### Traducción práctica
1. GitHub sufrió una incidencia en **Actions** durante el día.
2. Al aplicar mitigaciones, se generó una cola atrasada de eventos de asignación de *runners*.
3. El sistema de asignación de servidores está desatrasándose lentamente.
4. Los runners estándar (`ubuntu-latest`, usado por Pages) también están afectados.
5. Por eso el job queda en espera: no ha fallado, simplemente aún no le asignan máquina.

---

## 3. Qué hacer ahora

### Mientras la incidencia siga activa
- **No hacer commits vacíos repetidos:** solo acumularían más jobs en cola.
- **Trabajar en local con Live Server** sin problema; el desarrollo no depende de Pages.
- **No modificar `.nojekyll` ni la configuración de Pages** en `bitacora`: ya está correcto.

### Cuando GitHub Status reporte recuperación (Resolved / Monitoring)
1. Revisar si el job `#254` arrancó automáticamente.
2. Si expiró o se quedó colgado:
   - Ir a **Actions → pages build and deployment → Re-run jobs**, o
   - Forzar un nuevo despliegue desde terminal:
     ```bash
     git commit --allow-empty -m "chore: retrigger GitHub Pages deploy"
     git push
     ```
3. Verificar que la URL de Lilith responda con los cambios de `3.2.2-4`:
   `https://santiagoencodigo.github.io/bitacora/ai-lab/02-lilith/`

---

## 4. Aclaración: error distinto en `analisis-y-desarrollo-de-software`

Durante la revisión también apareció un fallo de build en **otro repositorio**:

- **Repo:** `santiagoencodigo/analisis-y-desarrollo-de-software`
- **Error:**
  ```text
  Liquid Exception: Liquid syntax error (line 66): Unknown tag 'elif'
  in trimestre-7/02-pruebas-de-software/01-casos-de-prueba/03-asistencia.md
  ```
- **Advertencia adicional:**
  ```text
  Liquid Warning: Liquid syntax error (line 53): [:end_of_string] is not a valid expression in "{{}}"
  in trimestre-5/02-codificar-el-software/10-documentacion-django.md
  ```
- **Por qué ocurre:** GitHub Pages está ejecutando **Jekyll** sobre los `.md` del repo. Jekyll interpreta `{{ ... }}` y `{% ... %}` como plantillas Liquid. Como esos apuntes incluyen sintaxis tipo Django/Jinja2 (`{% elif %}`), Liquid no la reconoce y rompe el build.
- **No tiene relación con Lilith ni con `bitacora`.**

### Solución recomendada para ese otro repo
Añadir un archivo `.nojekyll` vacío en la **raíz de `analisis-y-desarrollo-de-software`**:

```bash
touch .nojekyll
git add .nojekyll
git commit -m "chore: add .nojekyll to disable Jekyll"
git push
```

Con eso GitHub Pages sirve los archivos tal cual y deja de procesar los Markdown con Liquid.

### Alternativas (si se quisiera conservar Jekyll)
- Crear `_config.yml` en la raíz de ese repo con:
  ```yaml
  exclude:
    - trimestre-7/
  ```
- O envolver los fragmentos conflictivos dentro de los `.md` con:
  ```liquid
  {% raw %}
  ... código con {% elif %} o {{ variable }} ...
  {% endraw %}
  ```

---

## 5. Resumen en una tabla

| Repositorio | Problema | Causa | Acción |
|---|---|---|---|
| `bitacora` (Lilith) | Build #254 en `Waiting for a runner...` | Incidencia de GitHub Actions (cola de runners) | Esperar recuperación; luego re-run o commit vacío |
| `analisis-y-desarrollo-de-software` | `Unknown tag 'elif'` en Jekyll/Liquid | Markdown con sintaxis `{% elif %}` / `{{ }}` procesado por Jekyll | Añadir `.nojekyll` en su raíz (o `exclude` en `_config.yml`) |

---

## 6. Referencias

- Estado oficial: https://www.githubstatus.com
- Run afectado: `santiagoencodigo/bitacora` → Actions → `pages build and deployment #254`
- Captura de la incidencia: aviso *"Run start delays for self-hosted and larger runners"* (30/12/2026, 20:05–20:53 UTC)
```