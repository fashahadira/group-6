(() => {
  "use strict";

  // 1. Settings
  const DELAY = 3000;
  const root = document.documentElement,
    down = new Set();
  let timer = 0,
    wake = false,
    lastX = null,
    lastY = null;

  // 2. Style: fade the controls
  const style = document.createElement("style");
  style.textContent = `
    #topbar, #picker { transition: opacity .3s ease, visibility 0s; }
    .controls-hidden #topbar, .controls-hidden #picker { opacity: 0; visibility: hidden; pointer-events: none; transition: opacity .3s ease, visibility 0s linear .3s; }`;
  document.head.appendChild(style);

  // 3. Check if controls must stay visible
  const busy = () => {
    const start = document.getElementById("start"),
      menu = document.getElementById("lang-menu");
    if ((start && !start.hidden) || (menu && !menu.hidden)) return true;
    return [...document.querySelectorAll("#topbar, #picker")].some(
      (bar) =>
        bar.querySelector(":focus-visible") ||
        (matchMedia("(hover: hover)").matches && bar.matches(":hover")),
    );
  };

  // 4. Restart the hide timer
  const restart = () => {
    clearTimeout(timer);
    if (down.size) return;
    timer = setTimeout(() => (busy() ? restart() : root.classList.add("controls-hidden")), DELAY);
  };

  // 5. Show the controls
  const show = () => {
    root.classList.remove("controls-hidden");
    restart();
  };

  // 6. Event listener helper
  const on = (type, fn) =>
    window.addEventListener(type, fn, { capture: true, passive: type !== "click" });

  // 7. Pointer down
  on("pointerdown", (e) => {
    if (e.isPrimary) {
      down.clear();
      wake = root.classList.contains("controls-hidden");
    }
    down.add(e.pointerId);
    show();
  });

  // 8. Pointer move
  on("pointermove", (e) => {
    if (e.clientX === lastX && e.clientY === lastY) return;
    lastX = e.clientX;
    lastY = e.clientY;
    if (e.pointerType === "mouse" || down.has(e.pointerId)) show();
  });

  // 9. Pointer up and cancel
  const end = (e) => {
    down.delete(e.pointerId);
    restart();
  };
  on("pointerup", end);
  on("pointercancel", end);

  // 10. Wheel, keyboard and scroll
  on("wheel", show);
  on("keydown", show);
  on("scroll", restart);

  // 11. Click: ignore the tap that wakes the controls
  on("click", (e) => {
    if (wake && e.detail > 0) {
      wake = false;
      e.preventDefault();
      e.stopPropagation();
    } else restart();
  });

  // 12. Reset when the window loses focus or is shown again
  const reset = () => {
    down.clear();
    show();
  };
  window.addEventListener("blur", reset);
  document.addEventListener("visibilitychange", reset);
  window.addEventListener("pageshow", reset);
  window.addEventListener("pagehide", () => clearTimeout(timer));

  // 13. Public helper and first timer start
  window.controlsAutoHide = { isWakeTap: () => wake };
  restart();
})();
