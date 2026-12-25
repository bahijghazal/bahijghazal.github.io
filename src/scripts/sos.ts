// Emergency App: eight seconds to choose, then the response. Only a demonstration.
const demo = document.querySelector<HTMLElement>('.sos')!;
const find = <T extends Element = HTMLElement>(selector: string) => demo.querySelector<T>(selector)!;
const button = find('.sosb');
const choose = find('.choose');
const seconds = find('.cd b');
const types = [...demo.querySelectorAll<HTMLButtonElement>('.types button')];
const response = find('.resp');
const said = find('.said');
const again = find('.again');
const steps = [...response.querySelectorAll<HTMLElement>('li')];
const route = find<SVGPathElement>('.rt');
const driven = find<SVGPathElement>('.rd');
const unit = find<SVGPathElement>('.un');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let countdown = 0;
let frame = 0;

/** Puts the unit on its route, from 0 (start) to 1 (arrived), facing forward. */
const place = (progress: number) => {
  const length = route.getTotalLength();
  const at = (distance: number) => route.getPointAtLength(Math.max(0, Math.min(length, distance)));
  const here = at(length * progress);
  const ahead = at(length * progress + 1);
  const behind = at(length * progress - 1);
  const angle = (Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) / Math.PI;
  unit.setAttribute('transform', `translate(${here.x} ${here.y}) rotate(${angle})`);
  driven.style.strokeDashoffset = String(1 - progress);
};

const mark = (current: number) =>
  steps.forEach((step, i) => (step.className = i < current ? 'done' : i === current ? 'cur' : ''));

const stop = () => {
  clearInterval(countdown);
  cancelAnimationFrame(frame);
};

const reset = () => {
  stop();
  demo.classList.remove('going');
  button.hidden = false;
  choose.hidden = true;
  response.hidden = true;
  mark(-1);
  place(0);
};

const send = (type?: string) => {
  stop();
  choose.hidden = true;
  response.hidden = false;
  demo.classList.add('going');
  said.textContent = type ? `${type} alert sent.` : 'No answer, so the alert went out with the type unknown.';
  again.focus({ preventScroll: true });

  if (calm.matches) {
    place(1);
    mark(steps.length);
    return;
  }

  const start = performance.now();
  const step = (now: number) => {
    const time = (now - start) / 1000;
    const part = Math.min(1, Math.max(0, (time - 2.4) / 6));
    place(part < 0.5 ? 2 * part * part : 1 - 2 * (1 - part) * (1 - part));
    mark(time < 0.7 ? 0 : time < 1.5 ? 1 : time < 2.4 ? 2 : part < 0.75 ? 3 : part < 1 ? 4 : 5);
    if (part < 1) frame = requestAnimationFrame(step);
  };
  frame = requestAnimationFrame(step);
};

button.addEventListener('click', () => {
  let left = 8;
  button.hidden = true;
  choose.hidden = false;
  seconds.textContent = String(left);
  types[0].focus({ preventScroll: true });
  countdown = window.setInterval(() => {
    left -= 1;
    seconds.textContent = String(left);
    if (left <= 0) send();
  }, 1000);
});
types.forEach((type) => type.addEventListener('click', () => send(type.firstChild!.textContent!.trim())));
again.addEventListener('click', () => {
  reset();
  button.focus({ preventScroll: true });
});
addEventListener('pagehide', reset);
reset();

export {};
