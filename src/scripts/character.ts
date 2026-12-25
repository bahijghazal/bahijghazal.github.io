// The head and eyes follow the pointer. The eyes move first, the head catches up.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const character = document.querySelector<HTMLElement>('.char')!;
  const head = character.querySelector<HTMLElement>('.headmove')!;
  const eyes = character.querySelectorAll<HTMLElement>('.iris');
  const target = { x: 0, y: 0 };
  const headAt = { x: 0, y: 0 };
  const eyesAt = { x: 0, y: 0 };
  let moving = false;

  const clamp = (value: number) => Math.max(-1, Math.min(1, value));

  const step = () => {
    headAt.x += (target.x - headAt.x) * 0.07;
    headAt.y += (target.y - headAt.y) * 0.07;
    eyesAt.x += (target.x - eyesAt.x) * 0.2;
    eyesAt.y += (target.y - eyesAt.y) * 0.2;
    head.style.transform = `translate(${headAt.x * 0.75}%, ${headAt.y * 0.35}%) rotate(${headAt.x * 1.5}deg)`;
    eyes.forEach((eye) => (eye.style.transform = `translate(${eyesAt.x * 24}%, ${eyesAt.y * 7}%)`));
    moving = Math.abs(target.x - headAt.x) + Math.abs(target.y - headAt.y) > 0.002;
    if (moving) requestAnimationFrame(step);
  };

  const lookAt = (x: number, y: number) => {
    target.x = x;
    target.y = y;
    if (moving) return;
    moving = true;
    requestAnimationFrame(step);
  };

  addEventListener('pointermove', (event) => {
    const box = character.getBoundingClientRect();
    lookAt(
      clamp((event.clientX - box.x - box.width / 2) / (innerWidth * 0.42)),
      clamp((event.clientY - box.y - box.height * 0.33) / (innerHeight * 0.5)),
    );
  });
  document.documentElement.addEventListener('pointerleave', () => lookAt(0, 0));
}

export {};
