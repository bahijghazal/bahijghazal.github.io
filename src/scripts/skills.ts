// One group of skills is lit at a time. It moves on by itself until someone chooses.
const groups = document.querySelector<HTMLElement>('#skills .groups')!;
const wall = document.querySelector<HTMLElement>('.wall')!;
const buttons = [...groups.querySelectorAll('button')];
const words = [...wall.querySelectorAll<HTMLElement>('.w')];
const calm = matchMedia('(prefers-reduced-motion: reduce)');

let current = 0;
let timer = 0;
let visible = false;
let paused = false;
let chosen = false;

const show = (group: number) => {
  current = group;
  wall.classList.add('lit');
  buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === group)));
  words.forEach((word) => word.classList.toggle('on', Number(word.dataset.g) === group));
};

const run = () => {
  clearTimeout(timer);
  const automatic = visible && !paused && !chosen && !calm.matches;
  groups.classList.toggle('auto', automatic);
  if (!automatic) return;
  timer = window.setTimeout(() => {
    show((current + 1) % buttons.length);
    run();
  }, 3600);
};

const pause = (value: boolean) => {
  paused = value;
  run();
};

buttons.forEach((button, i) =>
  button.addEventListener('click', () => {
    chosen = true;
    show(i);
    run();
  }),
);

wall.addEventListener('pointerover', (event) => {
  const word = (event.target as Element).closest<HTMLElement>('.w');
  if (word && event.pointerType === 'mouse' && Number(word.dataset.g) !== current)
    show(Number(word.dataset.g));
});

for (const element of [groups, wall]) {
  element.addEventListener('pointerenter', (event) => event.pointerType === 'mouse' && pause(true));
  element.addEventListener('pointerleave', () => pause(false));
}
groups.addEventListener('focusin', () => pause(true));
groups.addEventListener('focusout', () => pause(false));

if (calm.matches) show(0);
new IntersectionObserver(
  ([entry]) => {
    if (entry.isIntersecting && !wall.classList.contains('lit')) show(0);
    visible = entry.isIntersecting;
    run();
  },
  { threshold: 0.25 },
).observe(wall);

export {};
