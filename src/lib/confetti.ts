import confetti from "canvas-confetti";

/** Standard confetti burst — mission complete */
export function fireMissionConfetti() {
  confetti({
    particleCount: 80,
    spread: 70,
    origin: { y: 0.6 },
    colors: ["#22d3ee", "#a855f7", "#34d399", "#facc15"],
  });
}

/** Epic gold confetti — boss defeated */
export function fireBossConfetti() {
  const duration = 2000;
  const end = Date.now() + duration;

  const frame = () => {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: ["#facc15", "#f59e0b", "#fbbf24", "#ffffff"],
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: ["#facc15", "#f59e0b", "#fbbf24", "#ffffff"],
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  };
  frame();

  // Big center burst after a beat
  setTimeout(() => {
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.5 },
      colors: ["#facc15", "#f59e0b", "#a855f7", "#22d3ee", "#ffffff"],
      startVelocity: 45,
    });
  }, 300);
}

/** Portfolio project submission celebration */
export function fireProjectConfetti() {
  confetti({
    particleCount: 100,
    spread: 90,
    origin: { y: 0.7 },
    colors: ["#f59e0b", "#fbbf24", "#22d3ee", "#34d399"],
  });
}

/** Level up celebration — massive burst */
export function fireLevelUpConfetti() {
  const burst = (delay: number) => {
    setTimeout(() => {
      confetti({
        particleCount: 60,
        spread: 100,
        origin: { x: Math.random(), y: Math.random() * 0.4 + 0.3 },
        colors: ["#22d3ee", "#a855f7", "#facc15", "#34d399", "#f43f5e"],
        startVelocity: 35,
      });
    }, delay);
  };
  burst(0);
  burst(200);
  burst(400);
  burst(600);
}

/** Achievement unlocked — subtle side burst */
export function fireAchievementConfetti() {
  confetti({
    particleCount: 40,
    spread: 50,
    origin: { x: 0.9, y: 0.1 },
    colors: ["#facc15", "#f59e0b"],
    startVelocity: 20,
    gravity: 1.5,
  });
}
