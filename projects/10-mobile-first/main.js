// main.js — Batatabit
// Tema (dark/light), menú móvil, enlace activo del navbar y modelo 3D del hero.

const root = document.documentElement;

// ============================================================
// 1. TEMA (dark / light)
// ============================================================
function initTheme() {
  const toggle = document.getElementById("theme-toggle");
  if (!toggle) return;

  function applyTheme(theme) {
    const isDark = theme === "dark";
    root.setAttribute("data-theme", isDark ? "dark" : "light");
    toggle.setAttribute("aria-checked", String(isDark));
    toggle.setAttribute(
      "aria-label",
      isDark ? "Activar modo claro" : "Activar modo oscuro"
    );
  }

  // El script inline del <head> ya puso data-theme antes del primer pintado.
  // Aquí solo sincronizamos el estado ARIA del botón.
  applyTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light");

  toggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem("batatabit-theme", next);
    } catch (e) {
      // Almacenamiento no disponible: el cambio aplica solo a esta sesión.
    }
  });
}

// ============================================================
// 2. MENÚ MÓVIL
// ============================================================
function initMobileMenu() {
  const toggle = document.getElementById("navbar-toggle");
  const menu = document.getElementById("navbar-menu");
  if (!toggle || !menu) return;

  const icon = toggle.querySelector("i");

  function setOpen(open) {
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute(
      "aria-label",
      open ? "Cerrar menú de navegación" : "Abrir menú de navegación"
    );
    if (icon) {
      icon.classList.toggle("bi-list", !open);
      icon.classList.toggle("bi-x-lg", open);
    }
  }

  toggle.addEventListener("click", () => {
    setOpen(!menu.classList.contains("is-open"));
  });

  // Cerrar al elegir un enlace (incluye anclas internas y externas)
  menu.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (link) setOpen(false);
  });

  // Cerrar con Escape y devolver el foco al botón
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });

  // Cerrar al hacer clic fuera del navbar
  document.addEventListener("click", (event) => {
    if (!menu.classList.contains("is-open")) return;
    const nav = toggle.closest(".navbar");
    if (nav && !nav.contains(event.target)) setOpen(false);
  });

  // Si se pasa a desktop con el menú abierto, cerrarlo
  const mq = window.matchMedia("(min-width: 768px)");
  const onChange = (e) => {
    if (e.matches) setOpen(false);
  };
  if (mq.addEventListener) mq.addEventListener("change", onChange);
  else if (mq.addListener) mq.addListener(onChange);
}

// ============================================================
// 3. ENLACE ACTIVO EN EL NAVBAR
// ============================================================
function initActiveLink() {
  const links = Array.from(
    document.querySelectorAll('.navbar__links a[href^="#"]')
  );
  if (!links.length || !("IntersectionObserver" in window)) return;

  const linkByHash = new Map();
  links.forEach((a) => linkByHash.set(a.getAttribute("href"), a));

  const setActive = (hash) => {
    links.forEach((a) => {
      a.classList.toggle("is-active", a.getAttribute("href") === hash);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive("#" + entry.target.id);
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );

  ["inicio", "tasas", "beneficios", "plans"].forEach((id) => {
    const el = document.getElementById(id);
    if (el && linkByHash.has("#" + id)) observer.observe(el);
  });
}

// ============================================================
// 4. MODELO 3D DEL HERO
// ============================================================
async function initCoin3D() {
  const canvas = document.getElementById("coin-canvas");
  const fallback = document.getElementById("coin-fallback");
  const media = canvas ? canvas.parentElement : null;
  if (!canvas || !fallback || !media) return;

  const showFallback = () => {
    canvas.style.display = "none";
    fallback.hidden = false;
  };

  // --- Detectar WebGL antes de descargar Three.js ---
  function hasWebGL() {
    try {
      const test = document.createElement("canvas");
      return !!(
        window.WebGLRenderingContext &&
        (test.getContext("webgl2") ||
          test.getContext("webgl") ||
          test.getContext("experimental-webgl"))
      );
    } catch (e) {
      return false;
    }
  }

  if (!hasWebGL()) {
    showFallback();
    return;
  }

  // --- Import dinámico: si el CDN falla, el resto de main.js sigue vivo ---
  let THREE, GLTFLoader, RoomEnvironment;
  try {
    THREE = await import("three");
    ({ GLTFLoader } = await import("three/addons/loaders/GLTFLoader.js"));
    ({ RoomEnvironment } = await import(
      "three/addons/environments/RoomEnvironment.js"
    ));
  } catch (e) {
    console.warn("Three.js no se pudo cargar:", e);
    showFallback();
    return;
  }

  const MODEL_URL = "./changelog/models/coin-dollar.glb";
  const SPEED = 0.6; // rad/s
  const SWITCH_INTERVAL = 5000; // ms entre cambios de dirección
  const TARGET_SIZE = 2.2; // tamaño máximo del modelo en unidades de escena
  const CAMERA_Z = 4.2;
  const MAX_DPR = 2;

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // --- Renderer ---
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
  } catch (e) {
    console.warn("No se pudo crear el renderer WebGL:", e);
    showFallback();
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_DPR));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.setClearColor(0x000000, 0); // fondo transparente: se ve el gradiente del hero

  // --- Escena y cámara ---
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0.2, CAMERA_Z);
  camera.lookAt(0, 0, 0);

  // --- Luces ---
  scene.add(new THREE.AmbientLight(0xffffff, 0.6));

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
  keyLight.position.set(4, 6, 5);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xffe9d5, 0.8);
  fillLight.position.set(-5, 2, -4);
  scene.add(fillLight);

  // Entorno PBR para que el material dorado tenga reflexiones creíbles
  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = env.texture;
    pmrem.dispose();
  } catch (e) {
    // Sin entorno: las luces direccionales son suficientes.
  }

  // --- Pivote: el modelo se centra dentro y gira sobre su propio eje ---
  const pivot = new THREE.Group();
  scene.add(pivot);

  // --- Carga del GLB ---
  const loader = new GLTFLoader();
  let modelReady = false;
  let aborted = false;

  loader.load(
    MODEL_URL,
    (gltf) => {
      const model = gltf.scene;

      // Centrar el modelo en el origen del pivote
      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      model.position.sub(center);

      // Escalar para que la dimensión máxima sea TARGET_SIZE
      const maxDim = Math.max(size.x, size.y, size.z) || 1;
      model.scale.setScalar(TARGET_SIZE / maxDim);

      pivot.add(model);
      modelReady = true;

      // Si el usuario prefiere menos movimiento, pintamos un solo frame
      if (reduceMotion) renderer.render(scene, camera);
    },
    undefined,
    (error) => {
      console.warn("No se pudo cargar el modelo GLB:", error);
      aborted = true;
      showFallback();
    }
  );

  // --- Tamaño responsivo ---
  function resize() {
    const w = media.clientWidth;
    const h = media.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  resize();
  if ("ResizeObserver" in window) {
    new ResizeObserver(resize).observe(media);
  } else {
    window.addEventListener("resize", resize);
  }

  // --- Animación: giro continuo con cambio de dirección cada SWITCH_INTERVAL ms ---
  if (reduceMotion) return; // ya se pintó un frame estático al cargar el modelo

  const clock = new THREE.Clock();
  let direction = 1;
  let lastSwitch = performance.now();

  function animate() {
    if (aborted) return;
    requestAnimationFrame(animate);

    const delta = Math.min(clock.getDelta(), 0.05); // evita saltos tras pestaña oculta

    const now = performance.now();
    if (now - lastSwitch >= SWITCH_INTERVAL) {
      direction *= -1;
      lastSwitch = now;
    }

    if (modelReady) {
      pivot.rotation.y += direction * SPEED * delta;
    }

    renderer.render(scene, camera);
  }

  animate();
}

// ============================================================
// ARRANQUE
// ============================================================
function boot() {
  initTheme();
  initMobileMenu();
  initActiveLink();

  initCoin3D().catch((e) => {
    console.warn("Error inicializando el modelo 3D:", e);
    const canvas = document.getElementById("coin-canvas");
    const fallback = document.getElementById("coin-fallback");
    if (canvas) canvas.style.display = "none";
    if (fallback) fallback.hidden = false;
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}