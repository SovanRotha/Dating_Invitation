import confetti from "canvas-confetti";

const colors = ["#EFA7BC", "#B76E79", "#FFFFFF", "#F2C879", "#D98497"];
let heart: confetti.Shape | undefined;
const heartShape = () =>
  (heart ??= confetti.shapeFromPath({ path: "M10 18C4 13 0 9 0 5a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-4 8-10 13z" }));

/** A few hearts from the element that was pressed. */
export function heartsFrom(element: Element, count = 14): void {
  const box = element.getBoundingClientRect();
  void confetti({
    particleCount: count, spread: 70, startVelocity: 22, gravity: 0.7, ticks: 90, scalar: 1.1,
    origin: { x: (box.left + box.width / 2) / innerWidth, y: (box.top + box.height / 2) / innerHeight },
    shapes: [heartShape()], colors, disableForReducedMotion: true, zIndex: 60,
  });
}

/** The big moment: a burst of hearts, then confetti from both sides. */
export function celebrate(): void {
  const base = { colors, disableForReducedMotion: true, zIndex: 60 };
  void confetti({ ...base, particleCount: 70, spread: 360, startVelocity: 32, gravity: 0.6, scalar: 1.8, ticks: 160, origin: { y: 0.45 }, shapes: [heartShape()] });
  [250, 700, 1150].forEach((delay) =>
    setTimeout(() => {
      void confetti({ ...base, particleCount: 35, angle: 60, spread: 60, origin: { x: 0, y: 0.75 } });
      void confetti({ ...base, particleCount: 35, angle: 120, spread: 60, origin: { x: 1, y: 0.75 } });
    }, delay),
  );
}
