"use client";

import { useEffect } from "react";

const brands = [
  { name: "SiteGuru", description: "SEO & digital growth" },
  { name: "CrazyWeb", description: "Affordable web design" },
];

// Enhance the server-rendered screenshots without disturbing the editable homepage HTML.
export default function HeroCarousel() {
  useEffect(() => {
    const root = document.getElementById("hero-ventures");
    if (!root) return;
    const track = root.querySelector<HTMLElement>(".venture-carousel-track");
    const slides = Array.from(root.querySelectorAll<HTMLAnchorElement>(".venture-slide"));
    const previous = root.querySelector<HTMLButtonElement>("[data-venture-prev]");
    const next = root.querySelector<HTMLButtonElement>("[data-venture-next]");
    const toggle = root.querySelector<HTMLButtonElement>("[data-venture-toggle]");
    const name = root.querySelector<HTMLElement>("[data-venture-name]");
    const description = root.querySelector<HTMLElement>("[data-venture-description]");
    const caption = root.querySelector<HTMLElement>(".venture-slide-caption");
    if (!track || slides.length !== brands.length || !previous || !next || !toggle || !name || !description || !caption) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let index = 0;
    let paused = motion.matches;
    let hovered = root.matches(":hover");
    let focused = root.contains(document.activeElement);
    let timer: number | undefined;
    function stopTimer() {
      if (timer !== undefined) window.clearInterval(timer);
      timer = undefined;
    }
    function showSlide(to: number, manual = false) {
      index = (to + slides.length) % slides.length;
      track!.style.transform = `translateX(-${index * 100}%)`;
      slides.forEach((slide, i) => {
        slide.inert = i !== index;
        slide.tabIndex = i === index ? 0 : -1;
        slide.setAttribute("aria-hidden", String(i !== index));
      });
      caption!.setAttribute("aria-live", manual ? "polite" : "off");
      name!.textContent = brands[index].name;
      description!.textContent = brands[index].description;
    }
    function restart() {
      stopTimer();
      if (!paused && !hovered && !focused && !document.hidden) {
        timer = window.setInterval(() => showSlide(index + 1), 5000);
      }
    }
    function updateToggle() {
      toggle!.setAttribute("aria-label", paused ? "Play slideshow" : "Pause slideshow");
      const symbol = toggle!.firstElementChild;
      if (symbol) symbol.textContent = paused ? "▶" : "Ⅱ";
    }
    const back = () => { showSlide(index - 1, true); restart(); };
    const forward = () => { showSlide(index + 1, true); restart(); };
    const playPause = () => { paused = !paused; updateToggle(); restart(); };
    const enter = (e: PointerEvent) => { if (e.pointerType === "mouse") { hovered = true; restart(); } };
    const leave = () => { hovered = false; restart(); };
    const focusIn = () => { focused = true; restart(); };
    const focusOut = (e: FocusEvent) => { focused = e.relatedTarget instanceof Node && root!.contains(e.relatedTarget); restart(); };
    const motionChange = () => { if (motion.matches) paused = true; updateToggle(); restart(); };

    previous.addEventListener("click", back);
    next.addEventListener("click", forward);
    toggle.addEventListener("click", playPause);
    root.addEventListener("pointerenter", enter);
    root.addEventListener("pointerleave", leave);
    root.addEventListener("focusin", focusIn);
    root.addEventListener("focusout", focusOut);
    document.addEventListener("visibilitychange", restart);
    motion.addEventListener("change", motionChange);
    showSlide(0);
    updateToggle();
    root.setAttribute("data-ready", "");
    restart();

    return () => {
      stopTimer();
      previous.removeEventListener("click", back);
      next.removeEventListener("click", forward);
      toggle.removeEventListener("click", playPause);
      root.removeEventListener("pointerenter", enter);
      root.removeEventListener("pointerleave", leave);
      root.removeEventListener("focusin", focusIn);
      root.removeEventListener("focusout", focusOut);
      document.removeEventListener("visibilitychange", restart);
      motion.removeEventListener("change", motionChange);
      root.removeAttribute("data-ready");
    };
  }, []);
  return null;
}
