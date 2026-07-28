import confetti from "canvas-confetti";

export function fireConfettiCelebration() {
  const duration = 2500;
  const end = Date.now() + duration;
  const colors = ["#E6B8A2", "#CFA15C", "#F5D9D9", "#FFF8F3"];

  (function frame() {
    confetti({ particleCount: 4, angle: 60, spread: 60, origin: { x: 0 }, colors });
    confetti({ particleCount: 4, angle: 120, spread: 60, origin: { x: 1 }, colors });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();

  confetti({ particleCount: 140, spread: 100, origin: { y: 0.5 }, colors, startVelocity: 45 });
}

export function fireFireworks() {
  const duration = 3000;
  const end = Date.now() + duration;
  const colors = ["#E6B8A2", "#CFA15C", "#F5D9D9", "#FFF8F3"];

  (function frame() {
    confetti({
      particleCount: 3,
      startVelocity: 30,
      spread: 360,
      ticks: 80,
      origin: { x: Math.random(), y: Math.random() * 0.5 },
      colors,
      shapes: ["circle"],
      scalar: 0.9,
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}
