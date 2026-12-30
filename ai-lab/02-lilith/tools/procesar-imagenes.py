# ============================================================
# LILITH STREETWEAR — tools/procesar-imagenes.py
# ------------------------------------------------------------
# Requiere: pip install pillow "rembg[cpu]"
# Uso:      python tools/procesar-imagenes.py
#
# - Respalda los originales en assets/img/originales/
# - Perchero: quita fondo, recorta márgenes y guarda PNG RGBA real
# - Prendas, modelos y hero: convierte a WebP real (<150 KB, máx 1200 px)
# - Logo: guarda PNG real
# ============================================================

import shutil
import sys
from io import BytesIO
from pathlib import Path
from PIL import Image

# Asegura salida legible en consolas Windows/VS Code
try:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
except Exception:
    pass

BASE = Path(__file__).resolve().parent.parent / "assets" / "img"
ORIGINALES = BASE / "originales"

DIRS_PERCHERO = ["perchero"]
DIRS_WEBP = ["prendas", "modelos", "hero"]
DIRS_PNG = ["logo"]


def log(msg: str):
    print(msg, flush=True)


def backup_originales():
    """Copia cada imagen original a assets/img/originales/ sin sobrescribir."""
    log("Respaldo de originales...")
    for sub in DIRS_PERCHERO + DIRS_WEBP + DIRS_PNG:
        d = BASE / sub
        if not d.exists():
            continue
        for f in sorted(d.iterdir()):
            if not f.is_file():
                continue
            if f.suffix.lower() not in (".png", ".webp", ".jpg", ".jpeg"):
                continue
            dest_dir = ORIGINALES / sub
            dest_dir.mkdir(parents=True, exist_ok=True)
            dest = dest_dir / f.name
            if not dest.exists():
                shutil.copy2(f, dest)
                log(f"[backup] originales/{sub}/{f.name}")


def quitar_fondo(img: Image.Image) -> Image.Image:
    """Carga rembg de forma perezosa y devuelve una imagen RGBA."""
    from rembg import remove
    resultado = remove(img)
    if isinstance(resultado, bytes):
        return Image.open(BytesIO(resultado)).convert("RGBA")
    return resultado.convert("RGBA")


def procesar_perchero():
    d = BASE / "perchero"
    if not d.exists():
        return
    log("Procesando perchero (fondo transparente)...")
    for f in sorted(d.iterdir()):
        if f.suffix.lower() not in (".png", ".webp", ".jpg", ".jpeg"):
            continue
        out = f.with_suffix(".png")
        try:
            img = Image.open(f).convert("RGBA")
            img = quitar_fondo(img)

            # Recortar márgenes vacíos según el canal alfa
            bbox = img.getbbox()
            if bbox:
                img = img.crop(bbox)

            # Margen transparente de 12 px
            pad = 12
            w, h = img.size
            canvas = Image.new("RGBA", (w + 2 * pad, h + 2 * pad), (0, 0, 0, 0))
            canvas.paste(img, (pad, pad))

            # Máximo 1200 px de alto
            if canvas.height > 1200:
                ratio = 1200 / canvas.height
                canvas = canvas.resize(
                    (int(canvas.width * ratio), 1200), Image.LANCZOS
                )

            canvas.save(out, "PNG", optimize=True)
            log(f"[OK] perchero -> {out.name}")
        except Exception as e:
            log(f"[ERROR] perchero/{f.name}: {e}")


def guardar_webp(img: Image.Image, out: Path):
    """Convierte a WebP real con reducción progresiva de calidad."""
    if img.mode in ("RGBA", "P"):
        img = img.convert("RGB")

    max_h = 1200
    if img.height > max_h:
        ratio = max_h / img.height
        img = img.resize((int(img.width * ratio), max_h), Image.LANCZOS)

    q = 82
    for q in range(82, 49, -4):
        img.save(out, "WEBP", quality=q, method=6)
        if out.stat().st_size <= 150 * 1024:
            break
    kb = out.stat().st_size // 1024
    log(f"[OK] webp -> {out.name} ({kb} KB, q={q})")


def procesar_webp():
    for sub in DIRS_WEBP:
        d = BASE / sub
        if not d.exists():
            continue
        log(f"Convirtiendo {sub} a WebP...")
        for f in sorted(d.iterdir()):
            if f.suffix.lower() not in (".png", ".webp", ".jpg", ".jpeg"):
                continue
            out = f.with_suffix(".webp")
            try:
                img = Image.open(f)
                guardar_webp(img, out)
            except Exception as e:
                log(f"[ERROR] {sub}/{f.name}: {e}")


def procesar_logo():
    d = BASE / "logo"
    if not d.exists():
        return
    log("Procesando logo a PNG real...")
    for f in sorted(d.iterdir()):
        if f.suffix.lower() not in (".png", ".webp", ".jpg", ".jpeg"):
            continue
        out = f.with_suffix(".png")
        try:
            img = Image.open(f)
            if img.mode not in ("RGBA", "RGB"):
                img = img.convert("RGBA")
            img.save(out, "PNG", optimize=True)
            log(f"[OK] logo -> {out.name}")
        except Exception as e:
            log(f"[ERROR] logo/{f.name}: {e}")


if __name__ == "__main__":
    backup_originales()
    procesar_perchero()
    procesar_webp()
    procesar_logo()
    log("Listo. Respaldos en assets/img/originales/")