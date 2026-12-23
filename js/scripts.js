// Periódico personal — interacciones
document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Cabezote delgado: aparece cuando el cabezote grande sale de la vista
  const masthead = document.querySelector(".masthead");
  const slim = document.querySelector(".slimhead");
  if (masthead && slim && "IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      const show = !entry.isIntersecting;
      slim.classList.toggle("is-visible", show);
      slim.toggleAttribute("inert", !show);
    }).observe(masthead);
  }

  // Fotos: la plancha azul se revela a color bajo el puntero
  document.querySelectorAll(".plate").forEach((plate) => {
    plate.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;
      const box = plate.getBoundingClientRect();
      plate.style.setProperty("--x", `${event.clientX - box.left}px`);
      plate.style.setProperty("--y", `${event.clientY - box.top}px`);
    });
    plate.addEventListener("pointerleave", () => {
      plate.style.removeProperty("--x");
      plate.style.removeProperty("--y");
    });
  });

  // La rotativa corre una sola vez por visita
  try { sessionStorage.setItem("prensa", "1"); } catch (e) {}

  // Toque o clic: revela la foto completa (las fotos sin enlace ni botón)
  document.querySelectorAll(".plate").forEach((plate) => {
    if (plate.closest("a, button")) return;
    const alt = plate.querySelector(".plate__color")?.alt || "foto";
    plate.tabIndex = 0;
    plate.setAttribute("role", "button");
    plate.setAttribute("aria-pressed", "false");
    plate.setAttribute("aria-label", `Ver a color: ${alt}`);
    const toggle = () => {
      const on = plate.classList.toggle("is-developed");
      plate.setAttribute("aria-pressed", String(on));
    };
    plate.addEventListener("click", toggle);
    plate.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggle();
      }
    });
  });

  // En táctil, una foto se revela al quedar centrada en pantalla
  const coarse = window.matchMedia("(hover: none)").matches;
  if (coarse && "IntersectionObserver" in window) {
    const develop = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-developed");
            develop.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "-35% 0px -35% 0px" }
    );
    document.querySelectorAll(".plate").forEach((plate) => develop.observe(plate));
  }

  // Video: las fotos de música abren el suplemento
  const supplement = document.getElementById("videoContainer");
  if (supplement) {
    const video = supplement.querySelector("video");
    const close = supplement.querySelector(".close-btn");
    let opener = null;

    document.querySelectorAll(".video-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        opener = trigger;
        supplement.hidden = false;
        supplement.classList.remove("is-open");
        void supplement.offsetWidth;
        supplement.classList.add("is-open");
        document.querySelectorAll(".video-trigger").forEach((t) => t.setAttribute("aria-expanded", "true"));
        trigger.closest(".plate")?.classList.add("is-developed");
        supplement.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        video.focus({ preventScroll: true });
      });
    });

    close?.addEventListener("click", () => {
      video.pause();
      supplement.hidden = true;
      document.querySelectorAll(".video-trigger").forEach((t) => t.setAttribute("aria-expanded", "false"));
      opener?.focus();
    });
  }

  // Clasificados: cada proyecto se despliega
  document.querySelectorAll(".ad__toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const ad = button.closest(".ad");
      const open = ad.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(open));
    });
  });
});
