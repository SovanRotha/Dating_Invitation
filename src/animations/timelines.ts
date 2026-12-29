import gsap from "gsap";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function finish(timeline: gsap.core.Timeline) {
  if (reduced()) timeline.progress(1);
  return timeline;
}

/** Seal breaks, flap swings up, the letter slides out, the envelope steps back. */
export function openEnvelope(root: HTMLElement, onComplete: () => void) {
  const q = gsap.utils.selector(root);
  return finish(
    gsap.timeline({ onComplete })
      .to(q("[data-seal]"), { scale: 1.25, duration: 0.18, ease: "power2.out" })
      .to(q("[data-seal]"), { scale: 0, opacity: 0, rotate: 40, duration: 0.3, ease: "back.in(2)" })
      .to(q("[data-flap]"), { rotateX: 180, duration: 0.7, ease: "power2.inOut" }, "-=0.05")
      .set(q("[data-flap]"), { zIndex: 0 }, "-=0.3")
      .to(q("[data-paper]"), { yPercent: -72, duration: 0.95, ease: "power3.out" }, "-=0.1")
      .to(root, { y: 60, opacity: 0, scale: 0.94, duration: 0.4, ease: "power2.in" }, "+=0.15"),
  );
}

/** The box shivers, the lid flies off, light and hearts come out. */
export function openGift(root: HTMLElement, onComplete: () => void) {
  const q = gsap.utils.selector(root);
  return finish(
    gsap.timeline({ onComplete })
      .to(root, { keyframes: { rotate: [0, -3, 3, -4, 4, 0] }, duration: 0.6, transformOrigin: "50% 100%" })
      .to(q("[data-lid]"), { y: -120, x: 70, rotate: 32, opacity: 0, duration: 0.8, ease: "power2.out", transformOrigin: "50% 50%" })
      .fromTo(q("[data-glow]"), { opacity: 0 }, { opacity: 1, duration: 0.6 }, "<0.1")
      .fromTo(q("[data-treat]"), { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: "back.out(1.6)" }, "<"),
  );
}
