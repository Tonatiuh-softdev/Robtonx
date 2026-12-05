(() => {
  const root = document.documentElement;

  const text = {
    en: {
      title: "Tonatiuh Preciado | Software Engineering Student",
      role: "Software Engineering Student",
      aboutTitle: "About me",
      about: "I build Android apps, backends and IoT systems. I’m especially interested in backend development, databases and cloud deployment.",
      skillsTitle: "What I do",
      langs: "Languages",
      dbs: "Databases",
      tools: "Frameworks & tools",
      eduTitle: "Education",
      degree: "Software Engineering",
      ongoing: "In progress",
      projectsTitle: "Projects",
      p1: "Real estate app for Manzanillo.",
      p2title: "IoT irrigation system",
      p2: "Plant moisture monitoring with ESP32 and a web app.",
      p3tag: "Algorithms",
      p3title: "Operations Research",
      p3: "Simplex and transportation method solvers.",
      toLight: "Switch to light mode",
      toDark: "Switch to dark mode",
    },
    es: {
      title: "Tonatiuh Preciado | Estudiante de Ingeniería de Software",
      role: "Estudiante de Ingeniería de Software",
      aboutTitle: "Sobre mí",
      about: "Desarrollo apps Android, backends y sistemas IoT. Me interesan sobre todo el backend, las bases de datos y el despliegue en la nube.",
      skillsTitle: "Lo que hago",
      langs: "Lenguajes",
      dbs: "Bases de datos",
      tools: "Frameworks y herramientas",
      eduTitle: "Estudios",
      degree: "Ingeniería de Software",
      ongoing: "En curso",
      projectsTitle: "Proyectos",
      p1: "App de bienes raíces para Manzanillo.",
      p2title: "Sistema de riego IoT",
      p2: "Monitoreo de humedad de plantas con ESP32 y app web.",
      p3tag: "Algoritmos",
      p3title: "Investigación de Operaciones",
      p3: "Programas del método simplex y de transporte.",
      toLight: "Cambiar a modo claro",
      toDark: "Cambiar a modo oscuro",
    },
  };

  let lang = "en";

  function readStore(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function writeStore(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* storage unavailable: the choice just won't be remembered */
    }
  }

  /* ---------- theme ---------- */

  const themeButton = document.getElementById("theme-toggle");

  function labelThemeButton() {
    const t = text[lang];
    themeButton.setAttribute("aria-label", root.dataset.theme === "dark" ? t.toLight : t.toDark);
  }

  themeButton.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    writeStore("theme", next);
    labelThemeButton();
  });

  /* follow the system setting until the visitor picks a theme */
  const systemLight = window.matchMedia ? matchMedia("(prefers-color-scheme: light)") : null;
  if (systemLight && systemLight.addEventListener) {
    systemLight.addEventListener("change", (event) => {
      if (readStore("theme")) return;
      root.dataset.theme = event.matches ? "light" : "dark";
      labelThemeButton();
    });
  }

  /* ---------- language ---------- */

  function setLang(next) {
    lang = text[next] ? next : "en";
    const t = text[lang];

    root.lang = lang;
    document.title = t.title;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = t[el.dataset.i18n];
      if (typeof value === "string") el.textContent = value;
    });

    document.querySelectorAll(".lang button").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
    });

    labelThemeButton();
  }

  document.querySelectorAll(".lang button").forEach((button) => {
    button.addEventListener("click", () => {
      setLang(button.dataset.lang);
      writeStore("lang", lang);
    });
  });

  const browserPrefersSpanish = (navigator.language || "").toLowerCase().startsWith("es");
  setLang(readStore("lang") || (browserPrefersSpanish ? "es" : "en"));
})();
